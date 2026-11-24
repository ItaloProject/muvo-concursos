import AsyncStorage from "@react-native-async-storage/async-storage";

const PREFIX = "muvo:guide-onboarding-seen:";

function keyFor(concursoId: string) {
  return `${PREFIX}${concursoId}`;
}

export async function hasSeenGuideOnboarding(
  concursoId: string,
): Promise<boolean> {
  try {
    const value = await AsyncStorage.getItem(keyFor(concursoId));
    return value === "1";
  } catch {
    return false;
  }
}

export async function markGuideOnboardingSeen(
  concursoId: string,
): Promise<void> {
  try {
    await AsyncStorage.setItem(keyFor(concursoId), "1");
  } catch {
    // Ignore persistence failures — modal may show again next visit.
  }
}
