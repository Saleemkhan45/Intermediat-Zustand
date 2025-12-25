import { create } from "zustand";

const useLightStore = create((set) => ({
   toggle: () => set((state) => ({isOn: !state.isOn}))
}))
export default useLightStore;
