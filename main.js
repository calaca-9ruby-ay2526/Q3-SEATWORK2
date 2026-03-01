function viewDiscount(){
    let budgetforlaptop = Number(document.getElementById("budgetInput").value);
    let discount = Number(budgetforlaptop * .2).toFixed(2);

    document.getElementById("brands").innerHTML=`
    <div class="container rounded pt-3 mt-3 text-center">
    <div class="brandheader">
        <h2 >Brands</h2>
    </div>
                <button type="button" class="btn btn-dark">Acer</button>
                <button type="button" class="btn btn-dark">Lenovo</button>
                <button type="button" class="btn btn-dark">Asus</button>
                 <p>Discount <span class="badge badge-bg-secondary">${discount}</span></p>  
</div>  
    
    
    
    `;
    

}

function viewLocation() {
    document.getElementById("location").innerHTML=`
       
     <div class="locationheader">
                <h2 >Store Location</h2>
        
            <img src="https://cdn.shopify.com/s/files/1/0607/4771/0635/files/VillMan_whitered.png?height=628&pad_color=1e2d7d&v=1639545402&width=1200 " alt="" width="50%">
            <div class="locationcontainer rounded">   
            <p>Quezon City: SM North EDSA (5th Floor Annex), Trinoma Mall (2nd floor), Gateway Mall (Cubao), and SM Fairview</p>
                <p>Mandaluyong City: SM Megamall (4th Floor Bldg. B), SM Cherry Shaw</p><br>
                <p>San Juan City: VMall Greenhills (3rd floor), GH Mall</p><br>
                <p>Taguig City: Market! Market! (4th floor)</p><br>
                <p>Makati City: Glorieta 2 (3rd Floor), One Ayala</p><br>
                <p>Pasay/Manila: SM Mall of Asia (Second Floor North Parking)</p><br>
                <p>Marikina City: SM Marikina</p><br>
                </div> 
                </div>  
                </div></div>

    `;
}