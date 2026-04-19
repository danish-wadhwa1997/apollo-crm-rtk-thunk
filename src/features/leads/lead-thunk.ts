import axios from "axios";
import { AppDispatch } from "../../store";
import { BASE_URL } from "../../constants.ts/constants";
import { getLeads, setError, setLoading } from "./lead-slice";

export const fetchLeads = (url: string) => {
  return async (dispatch: AppDispatch) => {
    dispatch(setLoading(true));
    try {
      const response = await axios.get(BASE_URL + url);
      if (response) {
        dispatch(getLeads(response.data));
      }
    } catch (error) {
      console.log("error");
      dispatch(
        setError({ status: true, errorInfo: "Error while fetching data" })
      );
    } finally {
      dispatch(setLoading(false));
    }
  };
};
