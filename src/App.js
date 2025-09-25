import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";
import AddClient from "./pages/addclient";
import ListeClient from "./pages/listeclient";
import EditClient from "./pages/editclient"; 
import AddAdmin from "./pages/addadmin";
import ListeAdmin from "./pages/listeadmin";
import EditAdmin from "./pages/editadmin";
import AddFournisseur from "./pages/addfournisseur";
import ListeFournisseur from "./pages/listefournisseur";
import EditFournisseur from "./pages/editfournisseur";
import AddCategorie from "./pages/addcategorie";
import ListeCategorie from "./pages/listecategorie";
import EditCategorie from "./pages/editcategorie";
import AddProduit from "./pages/addproduit";
import ListeProduit from "./pages/listeproduit";
import EditProduit from "./pages/editproduit";
import Catalogue from "./pages/catalogue";
import ProductDetail from "./pages/ProductDetail";
import Command from "./pages/Command";
import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";



import Register from "./pages/Register";
import Login from "./pages/login";




function App() {

  return (
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/addclient" element={<AddClient />} />
          <Route path="/listeclient" element={<ListeClient />} />
          <Route path="/editclient/:id" element={<EditClient />} />
          <Route path="/addadmin" element={<AddAdmin />} />
          <Route path="/listeadmin" element={<ListeAdmin />} />
          <Route path="/editadmin/:id" element={<EditAdmin />} />
          <Route path="/addfournisseur" element={<AddFournisseur />} />
          <Route path="/listefournisseur" element={<ListeFournisseur />} />
          <Route path="/editfournisseur/:id" element={<EditFournisseur />} />
          <Route path="/addcategorie" element={<AddCategorie />} />
          <Route path="/listecategorie" element={<ListeCategorie />} />
          <Route path="/editcategorie/:id" element={<EditCategorie />} />
          <Route path="/addproduit" element={<AddProduit />} />
          <Route path="/listeproduit" element={<ListeProduit />} />
          <Route path="/editproduit/:id" element={<EditProduit />} />
          <Route path="/catalogue" element={<Catalogue />} />
          <Route path="/catalogue/:id" element={<ProductDetail />} />
          <Route path="/command" element={<Command />} />
          <Route path="/aboutus" element={<AboutUs />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          </Routes>
      </BrowserRouter>
  );
}

export default App;