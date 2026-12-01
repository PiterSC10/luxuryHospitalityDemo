/**
 * Boundary for external services. The demo adapter accepts only the fields
 * displayed in the local summary and never sends or persists a request.
 * A production adapter must call an authenticated server where applicable.
 */
function demoRequest(summary) {
  return { ...summary, mode: 'demo', delivered: false };
}

const demoServices = Object.freeze({ request: demoRequest });

export function getServices(mode) {
  if (mode === 'demo') return demoServices;
  throw new Error('Production services have not been configured.');
}
