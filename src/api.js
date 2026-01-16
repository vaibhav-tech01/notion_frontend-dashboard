import axios from "axios";

export const getWorkload = async () => {
    const res = await axios.get("/api/workload");
    return res.data;
};
