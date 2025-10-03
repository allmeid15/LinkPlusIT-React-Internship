import Card from "./Card";

const HomeCards = ({ setOpenModal }) => {
  return (
    <>
      <section className="py-4">
        <div className="container-xl lg:container m-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-lg">
            <Card bg="bg-indigo-100">
              <h2 className="text-2xl mt-2 mb-4 font-bold">
                Looking for a new employee?
              </h2>
              <button
                className="inline-block bg-indigo-500 text-white rounded-lg px-4 py-2 hover:bg-indigo-600"
                onClick={() => setOpenModal(true)}
              >
                Add a User
              </button>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
};

export default HomeCards;
