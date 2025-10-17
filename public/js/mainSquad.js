"use strict";

import LogoutManager from './LogoutManager.js';
import SquadManager from './SquadManager.js';
import { footerMaker } from "./templates/footerTemplates.js";

new SquadManager();
new LogoutManager();
footerMaker();