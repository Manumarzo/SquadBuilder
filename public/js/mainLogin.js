"use strict";

import { initAlertHider } from "./alert.js";
import { footerMaker } from "./templates/footerTemplates.js";
import LoginManager from "./LoginManager.js";

new LoginManager();
initAlertHider(3000);
footerMaker();