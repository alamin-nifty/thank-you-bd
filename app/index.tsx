import { router } from "expo-router";
import { useEffect } from "react";

export default function Index() {
  useEffect(() => {
    // Old landing redirect (commented out per request):
    // const timeout = setTimeout(() => {
    //   router.replace("/splash");
    // }, 0);

    // New landing: go directly to Offers tab (home)
    const timeout = setTimeout(() => {
      router.replace("/(tabs)/offers");
    }, 0);
    return () => clearTimeout(timeout);
  }, []);

  return null;
}
