import express from 'express'


const app = express();

// app.get('/', (req, res) => {
//     res.send("this is a web page");
// })

app.get('/api/users/details', (req, res) => {
    const details = [
        {
            "id": 1,
            "name": "Alice Montgomery",
            "address": "123 Maple Street, Springfield, IL 62701",
            "profession": "Software Engineer",
            "profile_image": "https://randomuser.me/api/portraits/women/1.jpg",
            "description": "Full-stack developer passionate about open-source and machine learning."
        },
        {
            "id": 2,
            "name": "Benjamin Carter",
            "address": "456 Oak Avenue, Austin, TX 73301",
            "profession": "Graphic Designer",
            "profile_image": "https://randomuser.me/api/portraits/men/2.jpg",
            "description": "Creative designer with 10 years of experience in branding and illustration."
        },
        {
            "id": 3,
            "name": "Chloe Zhang",
            "address": "789 Pine Road, Seattle, WA 98101",
            "profession": "Data Scientist",
            "profile_image": "https://randomuser.me/api/portraits/women/3.jpg",
            "description": "Turning complex data into actionable insights. Loves Python and coffee."
        },
        {
            "id": 4,
            "name": "Daniel Okonkwo",
            "address": "101 Cedar Lane, Atlanta, GA 30303",
            "profession": "Marketing Manager",
            "profile_image": "https://randomuser.me/api/portraits/men/4.jpg",
            "description": "Strategic marketer focused on digital growth and brand storytelling."
        },
        {
            "id": 5,
            "name": "Emma Laurent",
            "address": "202 Birch Boulevard, Boston, MA 02110",
            "profession": "Physician",
            "profile_image": "https://randomuser.me/api/portraits/women/5.jpg",
            "description": "Board-certified family doctor dedicated to community health and wellness."
        },
        {
            "id": 6,
            "name": "Felix Varma",
            "address": "303 Walnut Court, Denver, CO 80202",
            "profession": "Architect",
            "profile_image": "https://randomuser.me/api/portraits/men/6.jpg",
            "description": "Designing sustainable spaces that blend modern aesthetics with nature."
        },
        {
            "id": 7,
            "name": "Gabriella Silva",
            "address": "404 Cherry Drive, Miami, FL 33130",
            "profession": "Content Writer",
            "profile_image": "https://randomuser.me/api/portraits/women/7.jpg",
            "description": "Bilingual storyteller crafting engaging content for tech and lifestyle brands."
        },
        {
            "id": 8,
            "name": "Henry Chen",
            "address": "505 Spruce Way, San Francisco, CA 94105",
            "profession": "Product Manager",
            "profile_image": "https://randomuser.me/api/portraits/men/8.jpg",
            "description": "Building products that matter with agile teams and user empathy."
        },
        {
            "id": 9,
            "name": "Irina Petrov",
            "address": "606 Fir Terrace, Chicago, IL 60607",
            "profession": "UX Researcher",
            "profile_image": "https://randomuser.me/api/portraits/women/9.jpg",
            "description": "Advocating for users through mixed-methods research and usability testing."
        },
        {
            "id": 10,
            "name": "James O'Reilly",
            "address": "707 Poplar Street, Portland, OR 97204",
            "profession": "Electrician",
            "profile_image": "https://randomuser.me/api/portraits/men/10.jpg",
            "description": "Licensed master electrician specializing in residential and solar installations."
        },
        {
            "id": 11,
            "name": "Keisha Brown",
            "address": "808 Redwood Avenue, Detroit, MI 48226",
            "profession": "Teacher",
            "profile_image": "https://randomuser.me/api/portraits/women/11.jpg",
            "description": "High school math teacher inspiring the next generation of problem solvers."
        },
        {
            "id": 12,
            "name": "Liam Nakamura",
            "address": "909 Sycamore Loop, Phoenix, AZ 85001",
            "profession": "Chef",
            "profile_image": "https://randomuser.me/api/portraits/men/12.jpg",
            "description": "Farm-to-table chef creating memorable dining experiences with local ingredients."
        },
        {
            "id": 13,
            "name": "Maya Kapoor",
            "address": "1010 Magnolia Way, Nashville, TN 37201",
            "profession": "Musician",
            "profile_image": "https://randomuser.me/api/portraits/women/13.jpg",
            "description": "Singer-songwriter blending folk and indie pop. On tour now."
        },
        {
            "id": 14,
            "name": "Nathaniel West",
            "address": "1111 Holly Court, Salt Lake City, UT 84101",
            "profession": "Financial Analyst",
            "profile_image": "https://randomuser.me/api/portraits/men/14.jpg",
            "description": "CFA with expertise in portfolio management and risk assessment."
        },
        {
            "id": 15,
            "name": "Olivia Hart",
            "address": "1212 Dogwood Drive, Richmond, VA 23219",
            "profession": "Veterinarian",
            "profile_image": "https://randomuser.me/api/portraits/women/15.jpg",
            "description": "Caring for companion animals and wildlife rehabilitation."
        },
        {
            "id": 16,
            "name": "Patrick Kim",
            "address": "1313 Beech Street, Las Vegas, NV 89101",
            "profession": "Cybersecurity Analyst",
            "profile_image": "https://randomuser.me/api/portraits/men/16.jpg",
            "description": "Protecting digital assets through threat hunting and incident response."
        },
        {
            "id": 17,
            "name": "Quinn Zhao",
            "address": "1414 Ash Lane, Columbus, OH 43215",
            "profession": "Journalist",
            "profile_image": "https://randomuser.me/api/portraits/women/17.jpg",
            "description": "Investigative reporter covering local government and social justice."
        },
        {
            "id": 18,
            "name": "Rafael Mendez",
            "address": "1515 Elm Street, Albuquerque, NM 87102",
            "profession": "Plumber",
            "profile_image": "https://randomuser.me/api/portraits/men/18.jpg",
            "description": "Licensed plumber available 24/7 for residential and commercial needs."
        },
        {
            "id": 19,
            "name": "Sophia Rossi",
            "address": "1616 Willow Road, New Orleans, LA 70112",
            "profession": "Event Planner",
            "profile_image": "https://randomuser.me/api/portraits/women/19.jpg",
            "description": "Creating unforgettable weddings, corporate events, and parties."
        },
        {
            "id": 20,
            "name": "Theo Janssen",
            "address": "1717 Cypress Avenue, Kansas City, MO 64105",
            "profession": "Photographer",
            "profile_image": "https://randomuser.me/api/portraits/men/20.jpg",
            "description": "Visual storyteller specializing in portraits, landscapes, and street photography."
        }
    ];
    res.send(details);
}
)

const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`http://localhost:${port}`);
})