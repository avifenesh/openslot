//
// Copyright (C) 2023 Nethesis S.r.l.
// SPDX-License-Identifier: GPL-3.0-or-later
//
import Vue, { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import store from "./store";

import CarbonComponentsVue from "@carbon/vue";
Vue.use(CarbonComponentsVue);

import axios from "axios";
axios.defaults.timeout = 10000;
// NS8 mixins expect the Vue 2 instance property, not vue-axios's
// version-detected Vue 3 application registration.
Vue.prototype.axios = axios;
Vue.prototype.$http = axios;

import ns8Lib from "@nethserver/ns8-ui-lib";
Vue.use(ns8Lib);

import VueDateFns from "vue-date-fns";
Vue.use(VueDateFns);

import LottieAnimation from "lottie-web-vue";
Vue.use(LottieAnimation);

import vueDebounce from "vue-debounce";
Vue.use(vueDebounce);

// filters
import { Filters } from "@nethserver/ns8-ui-lib";
for (const f in Filters) {
  Vue.filter(f, Filters[f]);
}

Vue.config.productionTip = false;

// i18n
import { createI18n } from "vue-i18n";
import { loadLanguage } from "./i18n";

loadI18n();

async function loadI18n() {
  const navigatorLang = navigator.language.substring(0, 2);
  const messages = await loadLanguage(navigatorLang);
  // vue-i18n 11 is a Vue 3 application plugin. The Composition API mode with
  // global injection serves this.$t and this.$i18n to the options API views.
  // Its deprecated legacy mode sets $n on every component instance, which the
  // compat build rejects. There is no $tc: plurals use $t(key, count).
  const i18n = createI18n({
    legacy: false,
    globalInjection: true,
    locale: navigatorLang,
    messages: { [navigatorLang]: messages.default },
  });

  // createApp of the compat build carries over what was registered on the
  // global Vue above (components, directives, filters, mixins, prototype).
  const app = createApp({
    router,
    store,
    render: (h) => h(App),
  });
  app.use(i18n);
  app.mount("#ns8-app");
}
