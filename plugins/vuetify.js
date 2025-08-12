import '@mdi/font/css/materialdesignicons.css'
import "@fortawesome/fontawesome-free/css/all.css";
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import * as labsComponents from 'vuetify/labs/components'
import { fa } from "vuetify/iconsets/fa";
import { aliases, mdi } from "vuetify/lib/iconsets/mdi";

export default defineNuxtPlugin((app) => {
    const vuetify = createVuetify({
        components: { ...components, ...labsComponents },
        directives,
        icons: {
            defaultSet: "mdi",
            aliases,
            sets: {
                mdi,
                fa,
            },
        },
        theme: {
            themes: {
                dark: {
                    colors: {
                        background: '#101010',
                        primary: '#FFF629',
                        secondary: '#ffffff',
                        accent: '#654284',
                        surface: '#1c1c1c',
                        error: "#f44336",
                        info: "#2196F3",
                        success: "#4caf50",
                        text: '#ffffff',
                        avatar: '#654284',
                        appbar: '#101010',
                        inputbg: '#202020',
                        "warning-bg": '#fff3cd',
                        "warning-text": '#856405',
                        stripe: '#635BFF'
                    }
                },
                light: {
                    colors: {
                        background: '#FFFFFF',
                        primary: '#D6CB00',
                        secondary: '#000000',
                        accent: '#9E7BBC',
                        surface: '#ffffff',
                        error: "#f44336",
                        info: "#2196F3",
                        success: "#4caf50",
                        text: '#000000',
                        avatar: '#FFF629',
                        appbar: '#654284',
                        stripe: '#635BFF'
                    }
                }
            },
            defaultTheme: 'light'
        }

    })
    app.vueApp.use(vuetify)
})