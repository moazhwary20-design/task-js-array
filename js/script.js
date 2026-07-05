


var product =["product1" ,"product2" ,"product3" , "product4" ];
var price =[ 100 , 200 , 300 , 400];


// read

function displayproducts(){
    if(product.length === 0){
       alert("go add task")
    }else{
         console.clear()
     product.forEach(function(el , index){
        console.log((index+1) + "=>" + el + " : " + el + " => " + price[index])
    })
    }
  
}


// Add

function addproduct(){
    var  newproduct = prompt("Enter new broduct");
    var  newprice = +prompt("Enter new price");
product.push(newproduct)
price.push(newprice)

displayproducts()
}

// delete

function deletebroduct(){
  
    // var deleteproduct1 = prompt("Enter number broduct to want delete");
    //  product.splice (deleteproduct1-1 , 1)
      var index = +prompt("Enter number of product to delete")

    if(index >= 0 && index <= product.length){

        product.splice(index-1 , 1)

        price.splice(index-1 , 1)

             displayproducts()

       }else{
        alert("this product does not exist");
           }
  
     displayproducts()
}

// ubdate

function ubdatebroduct(){
    var index = +prompt("Enter number of product to ubdate")

    if(index >= 0 && index <= product.length){

           var newproduct = prompt("Enter new name  broduct ");
            var newprice = +prompt("Enter new price ");

            product[index-1]=newproduct;
            price[index-1]=newprice;


             displayproducts()

    }else{
        alert("this product does not exist");
    }

    
}
