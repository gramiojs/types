import type {
    APIMethodReturn, APIMethodParams, TelegramBotFullInfo, TelegramUser,
    TelegramInputRichBlockExpandableBlockQuotation, TelegramUpdate,
} from "../out/index";

type Assert<T extends true> = T;
type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends
    (<T>() => T extends B ? 1 : 2) ? true : false;

type GetMe = Assert<Equal<APIMethodReturn<"getMe">, TelegramBotFullInfo>>;
type OrdinaryUser = Assert<Equal<"can_join_groups" extends keyof TelegramUser ? true : false, false>>;
type RequiredCapability = Assert<Equal<TelegramBotFullInfo["can_join_groups"], boolean>>;
type WidgetUpdates = Assert<Equal<
    Extract<keyof TelegramUpdate, "widget_query" | "shared_widget_query">,
    "widget_query" | "shared_widget_query"
>>;

const ephemeral: APIMethodParams<"sendMessage"> = {
    text: "Private", ephemeral_message_parameters: { callback_query_id: "callback" },
};
const widget: APIMethodParams<"sendWidget"> = { chat_id: 1, html: "<b>Hello</b>" };
const settings: APIMethodParams<"setMySettings"> = {
    supports_inline_queries: true, callback_query_mode: "auto", has_topic_sidebar: true,
};
const quote: TelegramInputRichBlockExpandableBlockQuotation = {
    type: "expandable_blockquote", blocks: [{ type: "paragraph", text: "Details" }],
};
// @ts-expect-error Bot API 10.5 replaces expandable quotation text with blocks.
const oldQuote: TelegramInputRichBlockExpandableBlockQuotation = { type: "expandable_blockquote", text: "Details" };

export { ephemeral, widget, settings, quote, oldQuote };
