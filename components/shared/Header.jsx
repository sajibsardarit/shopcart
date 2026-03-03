import React from "react";
import Container from "./Container";
import Logo from "./Logo";
import HeaderMenu from "./HeaderMenu";
import SearchBar from "./SearchBar";
import CartIcon from "../ui/CartIcon";
import FavouriteButton from "../ui/FavouriteButton";

const Header = () => {
  return (
    <header className="bg-white py-5 border-b border-b-black">
      <Container>
        <div className="flex items-center justify-between">
          <Logo />
          <HeaderMenu />
          <div className="flex gap-3">
            <SearchBar />
            <CartIcon />
            <FavouriteButton />
          </div>
        </div>
      </Container>
    </header>
  );
};

export default Header;
