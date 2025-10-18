import React, { useState } from "react";
import { Layout } from "antd";
import { fetchSchemes } from "./services/api";
import SchemeList from "./components/SchemeList";
import Header from "./components/Header";
import HeroBlock from "./components/Home/HeroBlock";
import ServicesBlock from "./components/Home/ServicesBlock";
import Footer from "./components/Home/Footer";
import GlobalStyles from "./styles/GlobalStyles";
import { Container } from "./components/common/Container";
import "./styles/App.css";

const { Content } = Layout;

function App() {
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("Male");
  const [category, setCategory] = useState("Farmer");
  const [income, setIncome] = useState("");
  const [educationalQualification, setEducationalQualification] = useState("Any");
  const [state, setState] = useState("All");
  const [maritalStatus, setMaritalStatus] = useState("Any");
  const [familySize, setFamilySize] = useState("");
  const [employmentType, setEmploymentType] = useState("Any");
  const [disabilityStatus, setDisabilityStatus] = useState(false);
  const [schemes, setSchemes] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const userData = {
      age: Number(age),
      gender,
      category,
      income: Number(income),
      educationalQualification,
      state,
      maritalStatus,
      familySize: Number(familySize),
      employmentType,
      disabilityStatus
    };

    try {
      setLoading(true);
      const result = await fetchSchemes(userData);
      setSchemes(result);
      setError(null);
    } catch (err) {
      console.error(err);
      setSchemes([]);
      setError(err.message || "Failed to fetch schemes");
    } finally {
      setLoading(false);
    }
  };

  const scrollToEligibility = () => {
    document.querySelector('.eligibility-form').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Layout>
      <GlobalStyles />
      <Header />
      <Content style={{ marginTop: 70 }}>
        <HeroBlock onFindSchemes={scrollToEligibility} />
        <ServicesBlock />
        
        <Container>
          <div className="main-content">
            <form onSubmit={handleSubmit} className="eligibility-form">
              <h2>Check Your Eligibility</h2>
              
              <div className="form-grid">
                <div className="form-group">
                  <label>Age:</label>
                  <input
                    type="number"
                    placeholder="Enter your age"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Gender:</label>
                  <select value={gender} onChange={(e) => setGender(e.target.value)}>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Category:</label>
                  <select value={category} onChange={(e) => setCategory(e.target.value)}>
                    <option value="Farmer">Farmer</option>
                    <option value="Student">Student</option>
                    <option value="Entrepreneur">Entrepreneur</option>
                    <option value="Senior Citizen">Senior Citizen</option>
                    <option value="Disability Support">Disability Support</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Annual Income:</label>
                  <input
                    type="number"
                    placeholder="Enter annual income"
                    value={income}
                    onChange={(e) => setIncome(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Educational Qualification:</label>
                  <select 
                    value={educationalQualification} 
                    onChange={(e) => setEducationalQualification(e.target.value)}
                  >
                    <option value="Any">Any</option>
                    <option value="High School">High School</option>
                    <option value="Graduate">Graduate</option>
                    <option value="Postgraduate">Postgraduate</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>State:</label>
                  <select value={state} onChange={(e) => setState(e.target.value)}>
                    <option value="All">All States</option>
                    <option value="Maharashtra">Maharashtra</option>
                    <option value="Delhi">Delhi</option>
                    <option value="Karnataka">Karnataka</option>
                    {/* Add more states as needed */}
                  </select>
                </div>

                <div className="form-group">
                  <label>Marital Status:</label>
                  <select 
                    value={maritalStatus} 
                    onChange={(e) => setMaritalStatus(e.target.value)}
                  >
                    <option value="Any">Any</option>
                    <option value="Single">Single</option>
                    <option value="Married">Married</option>
                    <option value="Widowed">Widowed</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Family Size:</label>
                  <input
                    type="number"
                    placeholder="Number of family members"
                    value={familySize}
                    onChange={(e) => setFamilySize(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label>Employment Type:</label>
                  <select 
                    value={employmentType} 
                    onChange={(e) => setEmploymentType(e.target.value)}
                  >
                    <option value="Any">Any</option>
                    <option value="Government">Government Employee</option>
                    <option value="Private">Private Sector</option>
                    <option value="Self-employed">Self-employed</option>
                    <option value="Unemployed">Unemployed</option>
                    <option value="Student">Student</option>
                    <option value="Retired">Retired</option>
                  </select>
                </div>

                <div className="form-group checkbox-group">
                  <label>
                    <input
                      type="checkbox"
                      checked={disabilityStatus}
                      onChange={(e) => setDisabilityStatus(e.target.checked)}
                    />
                    Person with Disability
                  </label>
                </div>
              </div>

              <button type="submit" className="submit-button">
                Check Eligibility
              </button>
            </form>

            {error && (
              <div className="error-message">
                Error: {error}
              </div>
            )}

            <div className="schemes-section">
              <h3>Recommended Schemes</h3>
              {loading ? (
                <div className="loading">Loading...</div>
              ) : (
                <SchemeList schemes={schemes} />
              )}
            </div>
          </div>
        </Container>
      </Content>
      <Footer />
    </Layout>
  );
}

export default App;