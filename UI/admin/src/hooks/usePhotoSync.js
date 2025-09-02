import { useCallback } from "react";
import { getPhotoSync } from "services";
import useAuth from "./useAuth";

const usePhotoSync = () => {
  const [, { getUserInfoData }] = useAuth();

  const photoSync = useCallback(
    async (params) => {
      try {
        const response = await getPhotoSync(params);

        if (response?.status === 200) {
          await getUserInfoData(); // Refresh user data on success
        }

        return { type: "photoSync/fulfilled", payload: response?.data };
      } catch (error) {
        return { type: "photoSync/rejected", error };
      }
    },
    [getUserInfoData]
  );

  return { photoSync };
};

export default usePhotoSync;
