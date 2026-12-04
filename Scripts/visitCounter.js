import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js';
import {
    getFirestore,
    doc,
    getDocFromServer,
    runTransaction,
    onSnapshot,
    serverTimestamp
} from 'https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js';

const BASE_VISITS = 865;
const VISIT_DOC_COLLECTION = 'site_metrics';
const VISIT_DOC_ID = 'visits';
const VISIT_DOC_PATH = `${VISIT_DOC_COLLECTION}/${VISIT_DOC_ID}`;
const SESSION_KEY = 'hamouda_visit_recorded_v1';
const LOCAL_CACHE_KEY = 'hamouda_last_visit_count_v1';

const OperationType = Object.freeze({
    CREATE: 'create',
    UPDATE: 'update',
    DELETE: 'delete',
    LIST: 'list',
    GET: 'get',
    WRITE: 'write'
});

let authInstance = null;
let currentDisplayedCount = BASE_VISITS;

function handleFirestoreError(error, operationType, path) {
    const user = authInstance?.currentUser || null;
    const errInfo = {
        error: error instanceof Error ? error.message : String(error),
        authInfo: {
            userId: user?.uid ?? null,
            email: user?.email ?? null,
            emailVerified: user?.emailVerified ?? null,
            isAnonymous: user?.isAnonymous ?? null,
            tenantId: user?.tenantId ?? null,
            providerInfo: user?.providerData?.map(provider => ({
                providerId: provider.providerId,
                email: provider.email
            })) || []
        },
        operationType,
        path
    };
    console.error('Firestore Error: ', JSON.stringify(errInfo));
    throw new Error(JSON.stringify(errInfo));
}

function renderVisitCount(targetValue) {
    const safeTarget = Math.max(BASE_VISITS, Math.floor(Number(targetValue) || BASE_VISITS));
    const nodes = document.querySelectorAll('[data-visit-count]');
    if (!nodes.length) return;

    try {
        localStorage.setItem(LOCAL_CACHE_KEY, String(safeTarget));
    } catch {
        // ignore storage restrictions
    }

    const startVal = currentDisplayedCount;
    currentDisplayedCount = safeTarget;

    if (startVal === safeTarget || Math.abs(safeTarget - startVal) > 500) {
        const formatted = safeTarget.toLocaleString('en-US');
        nodes.forEach((el) => { el.textContent = formatted; });
        return;
    }

    const duration = 420;
    const startTime = performance.now();

    function step(now) {
        const progress = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = Math.round(startVal + (safeTarget - startVal) * eased);
        const formatted = value.toLocaleString('en-US');
        nodes.forEach((el) => { el.textContent = formatted; });
        if (progress < 1) {
            requestAnimationFrame(step);
        }
    }

    requestAnimationFrame(step);
}

async function testConnection(db) {
    try {
        await getDocFromServer(doc(db, 'test', 'connection'));
    } catch (error) {
        if (error instanceof Error && error.message.includes('the client is offline')) {
            console.error('Please check your Firebase configuration.');
        }
    }
}

async function recordVisit(db, visitsRef) {
    let alreadyCounted = false;
    try {
        alreadyCounted = sessionStorage.getItem(SESSION_KEY) === '1';
    } catch {
        alreadyCounted = false;
    }

    if (alreadyCounted) return;

    try {
        const newCount = await runTransaction(db, async (transaction) => {
            const snap = await transaction.get(visitsRef);
            if (!snap.exists()) {
                const initialCount = BASE_VISITS + 1;
                transaction.set(visitsRef, {
                    count: initialCount,
                    updatedAt: serverTimestamp()
                });
                return initialCount;
            }

            const existingCount = Number(snap.data()?.count);
            const safeCurrent = Number.isInteger(existingCount) && existingCount >= BASE_VISITS
                ? existingCount
                : BASE_VISITS;
            const nextCount = safeCurrent + 1;

            transaction.update(visitsRef, {
                count: nextCount,
                updatedAt: serverTimestamp()
            });
            return nextCount;
        });

        try {
            sessionStorage.setItem(SESSION_KEY, '1');
        } catch {
            // ignore storage restrictions
        }

        if (typeof newCount === 'number') {
            renderVisitCount(newCount);
        }
    } catch (error) {
        try {
            handleFirestoreError(error, OperationType.WRITE, VISIT_DOC_PATH);
        } catch {
            // Already logged structured error; keep UI graceful
        }
    }
}

async function initVisitCounter() {
    // Instantly hydrate last known count (never below BASE_VISITS) to prevent flicker
    try {
        const cached = Number(localStorage.getItem(LOCAL_CACHE_KEY));
        if (Number.isFinite(cached) && cached >= BASE_VISITS) {
            currentDisplayedCount = Math.floor(cached);
            document.querySelectorAll('[data-visit-count]').forEach((el) => {
                el.textContent = currentDisplayedCount.toLocaleString('en-US');
            });
        }
    } catch {
        // ignore storage restrictions
    }

    let firebaseConfig = null;
    try {
        const response = await fetch('/firebase-applet-config.json', { cache: 'no-cache' });
        if (!response.ok) return;
        firebaseConfig = await response.json();
    } catch {
        return;
    }

    if (!firebaseConfig || !firebaseConfig.projectId || !firebaseConfig.apiKey) {
        return;
    }

    const app = initializeApp(firebaseConfig);
    authInstance = getAuth(app);
    const db = firebaseConfig.firestoreDatabaseId
        ? getFirestore(app, firebaseConfig.firestoreDatabaseId)
        : getFirestore(app);

    testConnection(db);

    const visitsRef = doc(db, VISIT_DOC_COLLECTION, VISIT_DOC_ID);

    onSnapshot(
        visitsRef,
        (snapshot) => {
            if (snapshot.exists()) {
                const count = Number(snapshot.data()?.count);
                if (Number.isFinite(count) && count >= BASE_VISITS) {
                    renderVisitCount(count);
                }
            } else {
                renderVisitCount(BASE_VISITS);
            }
        },
        (error) => {
            try {
                handleFirestoreError(error, OperationType.GET, VISIT_DOC_PATH);
            } catch {
                // Keep displayed count graceful
            }
        }
    );

    await recordVisit(db, visitsRef);
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        initVisitCounter();
    });
} else {
    initVisitCounter();
}
