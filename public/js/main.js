"use strict";

import CharacterManager from './CharacterManager.js';
import LogoutManager from './LogoutManager.js';
import { footerMaker } from './templates/footerTemplates.js';

new LogoutManager();
new CharacterManager();
footerMaker();