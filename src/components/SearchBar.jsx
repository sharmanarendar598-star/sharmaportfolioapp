import { useRef } from "react";

function SearchBar() {

  const searchRef = useRef();

  const searchProject = () => {
    alert(searchRef.current.value);
  };

  return (
    <>
      <input ref={searchRef} />

      <button onClick={searchProject}>
        Search
      </button>
    </>
  );
}

export default SearchBar;