// @ts-check
import icon from 'astro-icon';
import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
    integrations: [icon()],
    fonts: [{
        provider: fontProviders.local(),
        name: "Minecraft",
        cssVariable: "--font-minecraft",
        options: {
            variants: [{
                src: ["./src/assets/fonts/Minecraft.ttf"],
                weight: "400"
            }]
        }
    },
    {
        provider: fontProviders.local(),
        name: "DMSans",
        cssVariable: "--font-dm-sans",
        options: {
            variants: [{
                src: ["./src/assets/fonts/DMSans-VariableFont_opsz,wght.ttf"]
            }]
        }
    }
    ]
});
