import React, { useState } from "react";
import UserCard from "./components/cards.jsx";


const App = () => {
  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [role, setRole] = useState("");
  const [desc, setDesc] = useState("");

  const [alluser, setAlluser] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();
    setAlluser([...alluser,{name,image,role,desc}])
    setName("");
    setImage("");
    setRole("");
    setDesc("");
  };
  const deleteUser = (index) => {
  const updatedUsers = [...alluser]; // copy first
  updatedUsers.splice(index, 1);     // then mutate copy
  setAlluser(updatedUsers);
};
  return (
    <div className="h-[200vh] bg-black text-white">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className=" px-2 py-10 flex flex-wrap justify-center"
      >
        <input
          onChange={(e) => {
            setName(e.target.value);
          }}
          value={name}
          className="border-2 text-xl font-semibold px-5 py-5 rounded m-2 w-[45%]"
          type="text"
          placeholder="Enter Your Name"
        />
        <input
          onChange={(e) => {
            setImage(e.target.value);
          }}
          value={image}
          className="border-2 text-xl font-semibold px-5 py-5 rounded m-2 w-[45%]"
          type="text"
          placeholder="Image Url"
        />
        <input
          onChange={(e) => {
            setRole(e.target.value);
          }}
          value={role}
          className="border-2 text-xl font-semibold px-5 py-5 rounded m-2 w-[45%]"
          type="text"
          placeholder="Enter your position"
        />
        <input
          onChange={(e) => {
            setDesc(e.target.value);
          }}
          value={desc}
          className="border-2 text-xl font-semibold px-5 py-5 rounded m-2 w-[45%]"
          type="text"
          placeholder="Enter Description"
        />
        <button className="bg-emerald-700 active:scale-99 cursor-pointer px-5 py-5 rounded m-2 w-[90%]">
          Create User
        </button>
      </form>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 px-10">
        {alluser.map((elem, idx) => (
          <UserCard
            key={idx}
            elem={elem}
            index={idx}
            onDelete={deleteUser}
          />
        ))}
      </div>

    </div>
  );
};

export default App;
