import { createBrowserRouter } from "react-router-dom";

/* Layout */
import App from "./App";

/* Steps */
import Personal from "./steps/Personal/Personal";
import Experience from "./steps/Experience/Experience";
import Template from "./steps/Template/Template";

/* Preview */
import PreviewPage from "./preview/PreviewPage";
import PreviewGuard from "./preview/PreviewGuard";

/* Payment */
import Payment from "./payment/Payment";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Personal />,
      },
      {
        path: "experience",
        element: <Experience />,
      },
      {
        path: "template",
        element: <Template />,
      },
      {
        path: "preview",
        element: (
          <PreviewGuard>
            <PreviewPage />
          </PreviewGuard>
        ),
      },
      {
        path: "payment",
        element: <Payment />,
      },
    ],
  },
]);

export default router;