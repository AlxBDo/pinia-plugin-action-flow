import ActionsStoreFlow from "../core/ActionsStoreFlow";
import { StoreSubscriber } from "pinia-plugin-subscription/helpers";
import { pluginName } from "../utils/constants";
import type { ActionFlows } from "../types/plugin";


class ActionsFlow extends StoreSubscriber<ActionsStoreFlow> {
    protected override _name: string = pluginName
    constructor() {
        super(
            ActionsStoreFlow.customizeStore.bind(ActionsStoreFlow)
        )
    }
}

export default new ActionsFlow();

declare module 'pinia-plugin-subscription/types' {
    interface StoreOptionsExtensions {
        flows?: ActionFlows
    }
}