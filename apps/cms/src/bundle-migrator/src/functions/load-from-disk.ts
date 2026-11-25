import { snapshotFolder } from "../constants";
import mergeSnapshot from "./merge-snapshot";

const loadFromDisk = async () => {
  return mergeSnapshot(snapshotFolder);
};

export default loadFromDisk;
