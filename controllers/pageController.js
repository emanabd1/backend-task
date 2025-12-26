// Logic for different routes
const getHome = (req, res) => {
    res.json({ message: "Welcome to the Home Route!" });
};

const getAbout = (req, res) => {
    res.json({ message: "This is the About Route." });
};

const getContact = (req, res) => {
    res.json({ message: "Contact us at emanabdulsemed4398@gmail.com" });
};

// Dynamic Data Endpoint
const getGreeting = (req, res) => {
    const currentTime = new Date().toLocaleTimeString();
    res.json({ 
        greeting: "Hello, Developer!", 
        serverTime: currentTime 
    });
};

// Handle POST request (JSON Input)
const handlePostData = (req, res) => {
    const userData = req.body;
    
    if (!userData || Object.keys(userData).length === 0) {
        return res.status(400).json({ error: "No data provided" });
    }

    res.json({
        message: "Data received successfully!",
        receivedData: userData
    });
};

module.exports = {
    getHome,
    getAbout,
    getContact,
    getGreeting,
    handlePostData
};