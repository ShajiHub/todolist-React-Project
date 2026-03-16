
import styled from 'styled-components';

// Styled components for Header
const HeaderContainer = styled.header`
  box-shadow: 0 0 10px 5px #ff000066;
  width: 90%;
  margin: 20px auto;
  padding: 20px;
  background-color: #f0f8ff;
  border-radius: 8px;
`;

const Title = styled.h1`
  padding: 0 10px;
  font-size: 2.5em;
  margin-bottom: 20px;
  color: #cc5500;
  text-align: center;
`;

const HeaderContent = styled.div`
  max-width: 800px;
  margin: 0 auto;
  font-size: 1.2em;
  text-align: left;
`;

const Paragraph = styled.div`
  padding: 10px;
  margin-top: 20px;
  line-height: 1.6;
  color: #333;
  
  h3 {
    margin-bottom: 10px;
    color: #cc5500;
  }

  ul {
    list-style-type: disc;
    margin-left: 20px;
    margin-bottom: 20px;
  }

  li {
    margin-bottom: 10px;
  }
`;

const Header = () => {
    const assignmentName = "WEB301 Assignment#2 ";
    const fullName = "Shajitha Begam Mohamed Rafi";
    return (
      <HeaderContainer className="appHeader">
        <HeaderContent>
        <Title>{assignmentName} by {fullName}</Title>
          <Paragraph>
                <h2>Instructions to use the To-Do List App</h2>
                <h3>Adding a Task:</h3>
                <ul>
                    <li>Type the name of your task into the input field provided.</li>
                    <li>Click the "Add Item" button next to the input field.</li>
                    <li>The task will be added to your list immediately and will appear below the input field.</li>
                </ul>

                <h3>Viewing Tasks:</h3>
                <ul>
                    <li>All your tasks will appear as a list below the input field.</li>
                    <li>Each task is displayed with its title, and you can see them in the order they were added.</li>
                </ul>


                <h3>Managing Tasks:</h3>
                <ul>
                    <li>Currently, this version of the app only allows you to add tasks.</li>
                    <li>Future updates may include options to edit or delete tasks.</li>
                    <li></li>
                </ul>
                <h3>Resetting the Input Field:</h3>
                <ul>
                <li>After adding a task, the input field will automatically clear so you can easily add another task.</li>
                </ul>

          </Paragraph>
        </HeaderContent>
      </HeaderContainer>
    );
  };
  
  export default Header;