import { useState } from 'react';  // STEP 1: State management toolkit
import styled from 'styled-components';

// STEP 1: Define styled components
const Container = styled.div`
  margin: 0 auto;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 8px;
  max-width: 600px;
  background-color: #f9f9f9;
  
`;
const Title = styled.h2`
  color: #333;
  text-align: left;
`;


const List = styled.ol`
  text-align:left;
`;

const ListItem = styled.li`
  padding: 10px;
  border-bottom: 1px solid #ddd;
`;

const AddItemForm = styled.div`
  margin-top: 20px;
  display:flex;
  flex-direction: column;
 
  align-items: left;
`;

const Label = styled.label`
  margin-bottom: 10px;
  font-weight: bold;
  text-align:left;
`;

const Input = styled.input`
  padding: 10px;
  margin-bottom: 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
  width: 100%;
  max-width: 300px;
`;

const Button = styled.button`
  padding: 10px 20px;
  background-color: #cc5500;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  align-self: flex-start;
  &:hover {
    background-color: #ee5500;
  }
`;






const Content = () => {
    // STEP 2: Create a dataset of 5 objects
    const data = [
     {key:1,id: 1,title: "Do my React assignment."},
     {key:2,id: 2,title: "Do laundry"}, 
     {key:3,id: 3,title: "Dry cleaning"},
     {key:4,id: 4,title: "Buy groceries"}, 
     {key:5,id: 5,title: "Pick up medicines"},
    ];

    // STEP 3: State management for list (include the dataset)
    const [toDoList, setToDoList ] = useState(data);


    // STEP 4: state management for input field (include new items)
    const [newItem, setNewItem] = useState("");


    const addItem = () => {

        const keyValue = toDoList.length; // STEP 9a: Setting a unique key value

        const updatedList = [
        ...toDoList, // STEP 8: Spread the existing list
        {
            // STEP 9b: add new item with key
            key: keyValue + 1, 
            id: keyValue + 1, 
            title: newItem
        }
        ];

        console.log(updatedList);

        // STEP 10: Set the new state for the toDoList
        setToDoList(updatedList);

        // STEP 11: Input field reset
        setNewItem('');
    }
  
    const handleChange = (event) => {
      setNewItem(event.target.value);
    }

    const handleAddItem = () => {
      addItem();
      setNewItem(''); // Clear the input field after adding the item
  }

  return (
 
    <Container>
        <Title>My To Do List:</Title>

        {/* STEP 12: Remove the key prop error */}
        {/* <ol> */}
        <List>
        {toDoList.map((listItem) => {
            // STEP 5: Display the To Do List items
            
            return <ListItem key={listItem.id}>{listItem.title}</ListItem>
        })}
        {/* </ol> */}
        </List>

        <hr/>

        <AddItemForm className="addItemForm">
            <Label htmlFor="newItem">Add the following item to the To Do list:</Label>

            {/* STEP 6: Fill in the missing information on the input field tag - adding newItem through value and creating a ohandlehange function to handle the changes(capture the event change)*/}
            <Input type="text" id="newItem" value={newItem} onChange={handleChange} />

            {/* STEP 7: Fill in the appropriate onClick action - created handleAddItem function to add the item */}
            <Button onClick={handleAddItem}>Add Item</Button>
        </AddItemForm>
    </Container>
    
  );
}

export default Content;