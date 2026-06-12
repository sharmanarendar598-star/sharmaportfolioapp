import { useState } from "react";

function Contact() {

  const [form, setForm] = useState({
    name:"",
    email:"",
    message:""
  });

  const submitHandler = (e) => {
    e.preventDefault();

    if(!form.name || !form.email){
      alert("Fill all fields");
      return;
    }

    alert("Message Sent");
  };

  return (
    <section id="contact">

      <h1>Contact Me</h1>

      <form onSubmit={submitHandler}>

        <input
          placeholder="Name"
          value={form.name}
          onChange={(e)=>
            setForm({
              ...form,
              name:e.target.value
            })
          }
        />

        <input
          placeholder="Email"
          value={form.email}
          onChange={(e)=>
            setForm({
              ...form,
              email:e.target.value
            })
          }
        />

        <textarea
          placeholder="Message"
          value={form.message}
          onChange={(e)=>
            setForm({
              ...form,
              message:e.target.value
            })
          }
        />

        <button>
          Send Message
        </button>

      </form>

    </section>
  );
}

export default Contact;