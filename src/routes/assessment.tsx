import { AssessmentForm } from "@/components/Forms";
import { Eyebrow } from "@/components/PageParts";

export default function AssessmentPage() {
  return (
    <div className="form-page">
      <div className="container">
        <div className="form-page-heading">
          <Eyebrow>Start with the whole picture</Eyebrow>
          <h1>
            Tell us about
            <br />
            <em>your orchard.</em>
          </h1>
          <p>
            A few questions about your land, your practices and where you want to go. 
            Your answers help us understand how we can support you.
          </p>
        </div>
        <AssessmentForm />
      </div>
    </div>
  );
}
