import styles from "./ContractList.module.css";
import ContactItem from "./ContactItem";

function ContactList({ contacts, deleteHandeler }) {
  return (
    <div className={styles.container}>
      <h3>Contacts List</h3>
      {contacts.length ? (
        <ul className={styles.contacts}>
          {contacts.map((contact) => (
            <ContactItem
              deleteHandeler={deleteHandeler}
              key={contact.id}
              data={contact}
            />
          ))}
        </ul>
      ) : (
        <p className={styles.message}>Not Contacts Yet!</p>
      )}
    </div>
  );
}

export default ContactList;
