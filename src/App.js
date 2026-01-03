// class App extends Component {
//   constructor(props) {
//     super(props);
//     this.state = {
//       fournitures: [],
//       nom: '',
//       image: '',
//       description: '',
//       prix: '',
//       marque: '',
//       currentPage: 1,
//       fournituresPerPage: 3,
//       filterByMarque: '',
//     };
//   }

//   handleChange = (event) => {
//     this.setState({
//       [event.target.name]: event.target.value,
//     });
//   };

//   addFourniture = () => {
//     const newFourniture = {
//       id: Date.now(), // unique ID
//       nom: this.state.nom,
//       image: this.state.image,
//       description: this.state.description,
//       prix: this.state.prix,
//       marque: this.state.marque,
//     };

//     this.setState((prevState) => ({
//       fournitures: [...prevState.fournitures, newFourniture],
//       nom: '',
//       image: '',
//       description: '',
//       prix: '',
//       marque: '',
//     }));
//   };

//   editFourniture = (id) => {
//     const newNom = prompt("Edit fourniture name:", this.state.fournitures.find(f => f.id === id).nom);
//     const newDescription = prompt("Edit fourniture description:", this.state.fournitures.find(f => f.id === id).description);
//     this.setState(prevState => {
//       const fournitures = prevState.fournitures.map(f => f.id === id ? { ...f, nom: newNom, description: newDescription } : f);
//       return { fournitures };
//     });
//   };

//   removeFourniture = (id) => {
//     this.setState((prevState) => ({
//       fournitures: prevState.fournitures.filter((f) => f.id !== id),
//     }));
//   };

//   setCurrentPage = (pageNumber) => {
//     this.setState({
//       currentPage: pageNumber,
//     });
//   };

//   render() {
//     const { fournitures, currentPage, fournituresPerPage, filterByMarque } = this.state;

//     let filteredFournitures = fournitures;

//     if (filterByMarque) {
//       filteredFournitures = fournitures.filter(f => f.marque.includes(filterByMarque));
//     }

//     const indexOfLastFourniture = currentPage * fournituresPerPage;
//     const indexOfFirstFourniture = indexOfLastFourniture - fournituresPerPage;
//     const currentFournitures = filteredFournitures.slice(indexOfFirstFourniture, indexOfLastFourniture);

//     const pageNumbers = [];
//     for (let i = 1; i <= Math.ceil(filteredFournitures.length / fournituresPerPage); i++) {
//       pageNumbers.push(i);
//     }

//     const marquesList = fournitures.reduce((acc, f) => {
//       acc[f.marque] = (acc[f.marque] || 0) + 1;
//       return acc;
//     }, {});

//     return (
//       <div className="App">
//         <input
//           name="filterByMarque"
//           value={this.state.filterByMarque}
//           onChange={this.handleChange}
//           placeholder="Search by marque"
//         />

//         {Object.keys(marquesList).map(marque => (
//           <div key={marque}>
//             {marque} ({marquesList[marque]})
//           </div>
//         ))}

//         {currentFournitures.map((f) => (
//           <div key={f.id}>
//             <h3>{f.nom}</h3>
//             <img src={f.image} alt={f.description} width="100" />
//             <p>{f.description}</p>
//             <p>{f.prix}</p>
//             <button onClick={() => this.editFourniture(f.id)}>Edit</button>
//             <button onClick={() => this.removeFourniture(f.id)}>Remove</button>
//           </div>
//         ))}

//         <div>
//           {pageNumbers.map((number) => (
//             <button key={number} onClick={() => this.setCurrentPage(number)}>
//               {number}
//             </button>
//           ))}
//         </div>

//         <div>
//           <input
//             name="nom"
//             value={this.state.nom}
//             onChange={this.handleChange}
//             placeholder="Nom"
//           />
//           <input
//             name="image"
//             value={this.state.image}
//             onChange={this.handleChange}
//             placeholder="Image URL"
//           />
//           <input
//             name="description"
//             value={this.state.description}
//             onChange={this.handleChange}
//             placeholder="Description"
//           />
//           <input
//             name="prix"
//             value={this.state.prix}
//             onChange={this.handleChange}
//             placeholder="Prix"
//           />
//           <input
//             name="marque"
//             value={this.state.marque}
//             onChange={this.handleChange}
//             placeholder="Marque"
//           />
//           <button onClick={this.addFourniture}>Add</button>
//         </div>
//       </div>
//     );
//   }
// }

// export default App

import React, { Component } from 'react';

class Fourniture extends Component {
  constructor(props) {
    super(props);
    this.state = {
      produit: {
        id : 0,
        nom: '',
        image: null,
        prix: 0,
        marque: '',
      },
      listeProduits: [],
      listeMarques : [],
      listeDistinctMarques : [],
      cardsToShow: 3,
      selectedMarque: '',
    };
  }

  //! FUNCTIONS

  handleChange = (event) => {
    const { name, value } = event.target;
    this.setState((prevState) => ({
      produit: {
        ...prevState.produit,
        [name]: value,
      },
    }));
  };

  addValue = () => {
    //  update the id with a time value (ms) 
    const newProduit = { ...this.state.produit };
    newProduit.id = Date.now();

    this.setState((prevState) => ({
      listeProduits: [...prevState.listeProduits, newProduit],
      // Add the marque of the new product to listeMarques
      listeMarques: [...prevState.listeMarques, newProduit.marque], 
      // Add the new marque to listeDistinctMarques if it's unique
      listeDistinctMarques: [...new Set([...prevState.listeDistinctMarques, newProduit.marque])], 
      //? Set is a collection of unique values , any duplicates are automatically removed

      //pour vider les champs
      produit: {
        id : 0,
        nom: '',
        image: null,
        prix: 0,
        marque: '',
      },

    }));
  };

  sEdit = (p) => {
    this.setState({
      produit: p,
    });
  };

  bEdit = () => {
    this.setState((prevState) => ({
      productList: prevState.listeProduits.map((product) => {
        if (product.id === prevState.editId) {
          return prevState.product;
        } else {
          return product;
        }
      }),
      product: {
        id: 0,
        name: '',
        image: null,
        price: 0,
        brand: '',
      },
      editId: null, // Clear the editId
    }));
  }

  removeProduit = (produit) => {
    this.setState((prevState) => ({
      listeProduits: prevState.listeProduits.filter((p) => p !== produit),
    }));
  };

  handleMoreClick = () => {
    // Increase the number of cards to show by 3
    this.setState((prevState) => ({
      cardsToShow: prevState.cardsToShow + 3,
    }));
  };

  handleMarqueFilterChange = (event) => {
    const selectedMarque = event.target.value;
    this.setState({ selectedMarque });
  };

 //! JSX

  render() {
    const { listeProduits, cardsToShow } = this.state;
    const { selectedMarque } = this.state;
    return (<>
        <nav>
          <h2>Fourniture</h2>

          <select onChange={this.handleMarqueFilterChange} value={selectedMarque}>
          <option value="">All Brands</option>
          {this.state.listeDistinctMarques.map((distinctMarque) => (
            <option key={distinctMarque} value={distinctMarque}>
              {distinctMarque}
            </option>
  ))}
</select>
        </nav>

      <div style={{ display: 'flex' }}>

        {/* marque */}

        <div style={{ flex: 1, paddingRight: '10px' }}>
        <i>Marques</i>
          {this.state.listeDistinctMarques.map((distinctMarque) => (
            <div >
              {distinctMarque} ({this.state.listeMarques.filter((marque) => marque === distinctMarque).length})
            </div>
          ))}
        </div>



        {/* card */}

        cards
        <div style={{ flex: 3, display: 'flex', flexWrap: 'wrap' }}>
            {listeProduits.slice(0, cardsToShow).map((p) => (       
              <div style={{   width: '30%' ,padding: '10px' , border : '1px solid black', backgroundColor :'beige'}} >
              <p>{p.image}</p>
              {p.image && typeof p.image === 'string' && (
                <img src={p.image} alt={p.marque} />
              )}
              <p>{p.nom}</p>
              <p>{p.prix}</p>
              <button onClick={() => this.sEdit(p)}>Edit</button>
              <button onClick={() => this.removeProduit(p)}>Remove</button>
            </div>
          ))}
          {cardsToShow < listeProduits.length && (
          <button onClick={this.handleMoreClick}>More</button>)}
        </div>

      </div>

        <footer style={{ backgroundColor: 'yellow' }}>
          <input
            name="nom"
            type="text"
            placeholder="nom..."
            onChange={this.handleChange}
            value={this.state.produit.nom}
          />
          <input
            name="image"
            accept="image/*"
            type="file"
            placeholder="image..."
            onChange={this.handleChange}
          />
          <input
            name="prix"
            type="number"
            placeholder="prix..."
            onChange={this.handleChange}
            value={this.state.produit.prix}
          />
          <input
            name="marque"
            type="text"
            placeholder="marque..."
            onChange={this.handleChange}
            value={this.state.produit.marque}
          />

          <input type="button" value="add" onClick={this.addValue} />
          <input type="button" value="edit" onClick={this.bEdit} />
        </footer>
      </>
    );
  }
}

export default Fourniture;


// try removing id
// s/b edit
//review carrdstoshow


