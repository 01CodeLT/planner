import { pushKeys } from "../config/env";
import { UserSetting } from "../models/user_setting";
import { isPlatform } from "@ionic/react";

export class Push {
    static async subscribe(user: any, deviceId: string) {
        // Check if ios and web app added
        if (isPlatform('ios') && !((window.navigator as any).standalone)) {
            return;
        }

        // Register
        const swRegistration = await navigator.serviceWorker.ready;
        const pushManager = swRegistration.pushManager;

        if(pushManager) {
            try {
                // Check if already subscribed
                if((await pushManager.getSubscription()) !== null) {
                    console.log('Already subscribed');
                    return;
                }
                
                // Generate subscription
                const subscription = await pushManager.subscribe({
                    userVisibleOnly: true,
                    applicationServerKey: pushKeys.public
                });

                // Persist subscription
                await UserSetting.store({
                    id: deviceId,
                    user: user.uid, 
                    type: 'push', 
                    data: { 
                        v: subscription.toJSON()
                    }
                });
            } catch(e) {
                console.log(e);
            }
        }
    }
}