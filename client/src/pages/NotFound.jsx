import PageHeader from "../components/PageHeader";
import Button from "../components/Button";
import Seo from "../components/Seo";

function NotFound() {
  return (
    <>
      <Seo title="Page not found" noindex />
      <PageHeader
      image="/photos/laptop-work.webp"
      crumbs={[{ label: "Page not found" }]}
      title="This page got lost on the way"
      intro="The link may be old or mistyped. Try the home page or have a look at our services."
    >
      <div className="mt-9 grid gap-3 sm:flex sm:flex-wrap">
        <Button to="/" arrow>
          Go to home page
        </Button>
        <Button to="/services" variant="on-photo">
          View services
        </Button>
      </div>
    </PageHeader>
    </>
  );
}

export default NotFound;
