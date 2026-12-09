/**
 * UDG Builder Unshield
 * From the author of Universal Data Grid (available on the Salesforce AppExchange).
 *
 * Removes the click-capturing overlay ("shield") that App Builder and
 * Experience Builder place over components on the canvas, so you can
 * interact with your components while editing the page. Has no effect
 * outside the builders.
 *
 * USE AT YOUR OWN RISK. This relies on undocumented Salesforce builder
 * class names that may change in any release without notice. With the
 * shield removed, components on the canvas are fully live: buttons that
 * save, update or delete records WILL do so against real data.
 *
 * TESTED ON (December 2026):
 *   - Lightning App Builder: App Page, Record Page (Contact)
 *       Locker Service: pass | Lightning Web Security: pass
 *   - Experience Builder (LWR site)
 *       Locker Service: pass | Lightning Web Security: pass
 *   - Toggle off restores the stock builder shield (drag and drop).
 *
 * Note: one instance on the page unshields ALL components on the
 * canvas, standard ones included. Test in a sandbox.
 *
 * ---------------------------------------------------------------------
 * MIT License
 *
 * Copyright (c) 2026 XLerated LLC, Kevin Antonioli, author of Universal Data Grid (live on AppExchange)
 *
 * Permission is hereby granted, free of charge, to any person obtaining a
 * copy of this software and associated documentation files (the
 * "Software"), to deal in the Software without restriction, including
 * without limitation the rights to use, copy, modify, merge, publish,
 * distribute, sublicense, and/or sell copies of the Software, and to
 * permit persons to whom the Software is furnished to do so, subject to
 * the following conditions:
 *
 * The above copyright notice and this permission notice shall be included
 * in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS
 * OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
 * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
 * IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
 * CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
 * TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
 * SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
 * ---------------------------------------------------------------------
 */
import { LightningElement, api } from 'lwc';

const STYLE_ID = 'udg-builder-unshield';

const APP_BUILDER_CSS =
  '.sf-interactions-proxy:not(.flexipageEditorComponent), .elementProxyContainer{pointer-events:none !important;}' +
  '.flexipageEditorComponent.sf-interactions-proxy{pointer-events:auto !important;}';

const EXPERIENCE_BUILDER_CSS =
  '.interactions-proxy{pointer-events:none !important;}' +
  '.interactions-proxy .proxy-select-toolbox, .interactions-proxy .proxy-select-label-container{pointer-events:auto !important;}';

// Every copy on the page that currently wants the shield off.
const activeInstances = new Set();

function getShieldCss() {
  if (window.location.pathname.includes('flexipageEditor/surface.app')) {
    return APP_BUILDER_CSS;
  }
  if (window.location.hostname.includes('live-preview')) {
    return EXPERIENCE_BUILDER_CSS;
  }
  return null; // Not in a builder: do nothing.
}

function syncStyle() {
  const css = getShieldCss();
  const existing = document.getElementById(STYLE_ID);

  if (activeInstances.size > 0 && css) {
    if (!existing) {
      const style = document.createElement('style');
      style.id = STYLE_ID;
      style.textContent = css;
      document.head.appendChild(style);
    }
  } else if (existing) {
    existing.remove();
  }
}

export default class UdgBuilderUnshield extends LightningElement {
  _enabled = true;
  _connected = false;

  @api
  get enabled() {
    return this._enabled;
  }
  set enabled(value) {
    this._enabled = value === true || value === 'true';
    if (this._connected) {
      this.refresh();
    }
  }

  connectedCallback() {
    this._connected = true;
    this.refresh();
  }

  disconnectedCallback() {
    this._connected = false;
    this.refresh();
  }

  refresh() {
    if (this._connected && this._enabled) {
      activeInstances.add(this);
    } else {
      activeInstances.delete(this);
    }
    syncStyle();
  }
}
