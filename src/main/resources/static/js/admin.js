document.addEventListener("DOMContentLoaded", () => {

    const adminForm =
        document.getElementById("adminForm");

    adminForm.addEventListener("submit", (e) => {

        e.preventDefault();

        const product = {

            name:
            document.getElementById("name").value,

            price:
            document.getElementById("price").value,

            category:
            document.getElementById("category").value,

            brand:
            document.getElementById("brand").value,

            image:
            document.getElementById("image").value

        };

        fetch("http://localhost:8080/products", {

            method: "POST",

            headers: {

                "Content-Type":
                    "application/json"

            },

            body: JSON.stringify(product)

        })

            .then(response => response.json())

            .then(data => {

                alert("Product Added Successfully! 🚀");

                adminForm.reset();

            });

    });

});