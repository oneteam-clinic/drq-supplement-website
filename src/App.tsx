import { Route, Routes } from "react-router-dom";
import ScrollToTop from "@/components/ScrollToTop";
import Option1Layout from "@/layouts/Option1Layout";
import Option2Layout from "@/layouts/Option2Layout";
import Option3Layout from "@/layouts/Option3Layout";
import Option4Layout from "@/layouts/Option4Layout";
import Option5Layout from "@/layouts/Option5Layout";
import Option6Layout from "@/layouts/Option6Layout";
import Option7Layout from "@/layouts/Option7Layout";

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/option2/*" element={<Option2Layout />} />
        <Route path="/option3/*" element={<Option3Layout />} />
        <Route path="/option4/*" element={<Option4Layout />} />
        <Route path="/option5/*" element={<Option5Layout />} />
        <Route path="/option6/*" element={<Option6Layout />} />
        <Route path="/option7/*" element={<Option7Layout />} />
        <Route path="/*" element={<Option1Layout />} />
      </Routes>
    </>
  );
}
