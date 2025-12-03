import { router } from "expo-router";
import { useEffect } from "react";

export default function Index() {
  useEffect(() => {
    // Old landing redirect (commented out per request):
    // const timeout = setTimeout(() => {
    //   router.replace("/splash");
    // }, 0);

    // Landing: go directly to Categories tab
    const timeout = setTimeout(() => {
      router.replace("/(tabs)/offers");
    }, 0);
    return () => clearTimeout(timeout);
  }, []);

  return null;
}
