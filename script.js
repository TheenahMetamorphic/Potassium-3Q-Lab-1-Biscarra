const c=299780000;
function calculateRelativisticKineticEnergy (){
    let message;
   let velocity = parseFloat(document.getElementById("velocity").value);
   let mass = parseFloat(document.getElementById("mass").value);
   let result = relativisticKineticEnergy = mass*(c**2)/ Math.sqrt(1/1-(velocity**2/c**2));
  document.getElementById("result").innerText =`The Relativistic Kinetic Energy is ${relativisticKineticEnergy}`;
    }