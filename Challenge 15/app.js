class Form {
  #fields = [];
  #fromElement = document.createElement("form");
  title;
  constructor(title) {
    this.title = document.createElement("h1");
    this.title.innerText = title;
  }

  #submit(e) {
    // Prevent page from refreshing on form submit.
    e.preventDefault();

    // Collect the values from the form fields. formData will be an array of objects
    // with key-value pairs referring to each field's name and value.
    const formData = this.#fields.map((field) => {
      return {
        [field.name]: field.value
      };
    });

    // Find the toast element and add the "show" class to it.
    const toastElement = document.querySelector("#toast");
    toastElement.classList.add("show");
    console.log(formData);
    // Set the text content of the toast element to be a JSON representation of formData.
    toastElement.textContent = formData.map((el) => JSON.stringify(el));

    console.log(formData);

    // Wait 5 seconds, then remove the show class from the toast.
    setTimeout(() => {
      toastElement.classList.remove("show");
    }, 5000);

    return formData;
  }

  addfield(field) {
    if (field instanceof Field) {
      this.#fields.push(field);
    } else {
      console.error("this element is not an instance of field.");
    }
  }

  render() {
    //Création du formulaire
    document.body.append(this.#fromElement);

    //Ajout de tout les éléments du formulaire
    const form = document.querySelector("form");
    form.append(this.title);
    this.#fields.forEach((el) => form.append(el.render()));

    //ajout de submit
    const submit = document.createElement("button");
    submit.textContent = "submit";
    form.append(submit);
    this.#fromElement.addEventListener("submit", this.#submit.bind(this));
  }
}

class Field {
  name;
  type;
  label;
  #inputElement;

  constructor(name, type, label) {
    this.name = name;
    this.type = type;
    this.label = label;

    this.#inputElement = document.createElement("input");
    this.#inputElement.type = type;
    this.#inputElement.name = name;

    console.log(this.#inputElement);
  }
  get value() {
    return this.#inputElement.value;
  }

  render() {
    const div = document.createElement("div");
    div.classList.add("field-container");
    const label = document.createElement("label");
    label.innerText = this.label;
    div.append(label);
    div.append(this.#inputElement);
    return div;
  }
}

const mail = new Field("email", "email", "email");
const pwd = new Field("password", "password", "password");
const form = new Form("Hi, please login...");

form.addfield(mail);
form.addfield(pwd);
form.render();
