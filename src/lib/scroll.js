let lenisInstance = null;

export function registerLenis(instance) {
  lenisInstance = instance;
}

export function scrollToTarget(target, options = {}) {
  if (!lenisInstance) return false;
  lenisInstance.resize();
  lenisInstance.scrollTo(target, { duration: 1.1, force: true, ...options });
  return true;
}

export function resetScroll() {
  if (!lenisInstance) return false;
  lenisInstance.resize();
  lenisInstance.scrollTo(0, { immediate: true, force: true });
  return true;
}
