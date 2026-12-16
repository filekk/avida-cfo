import { ref } from "vue";
import { getConfig } from "@/api/system";

/** Public MLflow UI address from /api/config ("" = no link). Fetched once, shared by every NavLinks instance. */
export const mlflowUrl = ref("");

getConfig()
  .then((c) => {
    const url = (c.mlflow_ui_url ?? "").trim();
    if (/^https?:\/\//i.test(url)) mlflowUrl.value = url;
  })
  .catch(() => {
    /* no config → no link */
  });
