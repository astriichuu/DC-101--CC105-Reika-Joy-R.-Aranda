// LocalStorage-based Vehicle Rental System

function loadData(key){
  return JSON.parse(localStorage.getItem(key) || "[]");
}
function saveData(key,data){
  localStorage.setItem(key, JSON.stringify(data));
}

function showPage(page){
  // Update active nav button
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.remove('active');
    if(btn.dataset.page === page) btn.classList.add('active');
  });
  
  // Render page content
  if(page==='vehicles') renderVehicles();
  if(page==='customers') renderCustomers();
  if(page==='rentals') renderRentals();
}

function renderVehicles(){
  let vehicles=loadData('vehicles');
  let html = `
    <h2><span>🚙</span> Vehicles</h2>
    <form onsubmit="addVehicle(event)">
      <input id="v_name" placeholder="Vehicle Name" required>
      <input id="v_rate" placeholder="Rate per Day (₱)" type="number" step="0.01" required>
      <button type="submit">➕ Add Vehicle</button>
    </form>
  `;
  
  if(vehicles.length === 0) {
    html += `
      <div class="empty-state">
        <div class="empty-state-icon">🚗</div>
        <div class="empty-state-text">No vehicles added yet. Add your first vehicle above!</div>
      </div>
    `;
  } else {
    html += `<table>
      <thead>
        <tr>
          <th>🚗 Name</th>
          <th>💰 Rate/Day</th>
          <th>⚙️ Action</th>
        </tr>
      </thead>
      <tbody>`;
    vehicles.forEach((v,i)=>{
      html+=`<tr>
        <td><strong>${v.name}</strong></td>
        <td>₱${parseFloat(v.rate).toFixed(2)}</td>
        <td><button class="delete-btn" onclick="deleteVehicle(${i})">🗑️ Delete</button></td>
      </tr>`;
    });
    html+=`</tbody></table>`;
  }
  
  document.getElementById('content').innerHTML=html;
}

function addVehicle(e){
  e.preventDefault();
  let vehicles=loadData('vehicles');
  vehicles.push({name:v_name.value, rate:v_rate.value});
  saveData('vehicles',vehicles);
  showPage('vehicles');
}
function deleteVehicle(i){
  let vehicles=loadData('vehicles');
  vehicles.splice(i,1);
  saveData('vehicles',vehicles);
  showPage('vehicles');
}

function renderCustomers(){
  let customers=loadData('customers');
  let html = `
    <h2><span>👥</span> Customers</h2>
    <form onsubmit="addCustomer(event)">
      <input id="c_name" placeholder="Customer Name" required>
      <input id="c_phone" placeholder="Phone Number" type="tel" required>
      <button type="submit">➕ Add Customer</button>
    </form>
  `;
  
  if(customers.length === 0) {
    html += `
      <div class="empty-state">
        <div class="empty-state-icon">👤</div>
        <div class="empty-state-text">No customers registered yet. Add your first customer above!</div>
      </div>
    `;
  } else {
    html += `<table>
      <thead>
        <tr>
          <th>👤 Name</th>
          <th>📞 Phone</th>
          <th>⚙️ Action</th>
        </tr>
      </thead>
      <tbody>`;
    customers.forEach((c,i)=>{
      html+=`<tr>
        <td><strong>${c.name}</strong></td>
        <td>${c.phone}</td>
        <td><button class="delete-btn" onclick="deleteCustomer(${i})">🗑️ Delete</button></td>
      </tr>`;
    });
    html+=`</tbody></table>`;
  }
  
  document.getElementById('content').innerHTML=html;
}

function addCustomer(e){
  e.preventDefault();
  let customers=loadData('customers');
  customers.push({name:c_name.value, phone:c_phone.value});
  saveData('customers',customers);
  showPage('customers');
}
function deleteCustomer(i){
  let customers=loadData('customers');
  customers.splice(i,1);
  saveData('customers',customers);
  showPage('customers');
}

function renderRentals(){
  let vehicles=loadData('vehicles');
  let customers=loadData('customers');
  let rentals=loadData('rentals');

  let vOptions=vehicles.map((v,i)=>`<option value="${i}">${v.name} - ₱${parseFloat(v.rate).toFixed(2)}/day</option>`).join('');
  let cOptions=customers.map((c,i)=>`<option value="${i}">${c.name}</option>`).join('');

  let html = `
    <h2><span>📋</span> Rentals</h2>
    <form onsubmit="addRental(event)">
      <div style="width: 100%;">
        <label>👤 Customer:</label>
        <select id="r_customer">${cOptions || '<option disabled>No customers available</option>'}</select>
      </div>
      <div style="width: 100%;">
        <label>🚗 Vehicle:</label>
        <select id="r_vehicle">${vOptions || '<option disabled>No vehicles available</option>'}</select>
      </div>
      <div style="width: 100%;">
        <label>📅 Days:</label>
        <input id="r_days" type="number" min="1" placeholder="Number of days" required>
      </div>
      <button type="submit" ${!vehicles.length || !customers.length ? 'disabled style="opacity: 0.5; cursor: not-allowed;"' : ''}>➕ Add Rental</button>
    </form>
  `;
  
  if(rentals.length === 0) {
    html += `
      <div class="empty-state">
        <div class="empty-state-icon">📝</div>
        <div class="empty-state-text">No rentals recorded yet. Create your first rental above!</div>
      </div>
    `;
  } else {
    html += `<table>
      <thead>
        <tr>
          <th>👤 Customer</th>
          <th>🚗 Vehicle</th>
          <th>📅 Days</th>
          <th>💰 Total</th>
          <th>⚙️ Action</th>
        </tr>
      </thead>
      <tbody>`;
    rentals.forEach((r,i)=>{
      let total = parseFloat(vehicles[r.vehicle].rate) * parseFloat(r.days);
      html+=`<tr>
        <td><strong>${customers[r.customer].name}</strong></td>
        <td>${vehicles[r.vehicle].name}</td>
        <td>${r.days} day${r.days != 1 ? 's' : ''}</td>
        <td><strong style="color: var(--success);">₱${total.toFixed(2)}</strong></td>
        <td><button class="delete-btn" onclick="deleteRental(${i})">🗑️ Delete</button></td>
      </tr>`;
    });
    html+=`</tbody></table>`;
  }
  
  document.getElementById('content').innerHTML=html;
}

function addRental(e){
  e.preventDefault();
  let rentals=loadData('rentals');
  rentals.push({customer:r_customer.value, vehicle:r_vehicle.value, days:r_days.value});
  saveData('rentals',rentals);
  showPage('rentals');
}
function deleteRental(i){
  let rentals=loadData('rentals');
  rentals.splice(i,1);
  saveData('rentals',rentals);
  showPage('rentals');
}

// Default
showPage('vehicles');
