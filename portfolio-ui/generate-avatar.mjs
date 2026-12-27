import { createAvatar } from "@dicebear/core";
import * as openPeeps from "@dicebear/open-peeps";
import { writeFileSync } from "node:fs";
const svg=createAvatar(openPeeps,{seed:"Dipan collaboration",size:160,backgroundColor:["d7ceff"],radius:50}).toString();
writeFileSync("../illustrations/open-peeps.svg",svg);
