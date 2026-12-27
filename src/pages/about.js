import React from 'react'
import { Link } from 'gatsby'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBookReader, faHiking } from '@fortawesome/free-solid-svg-icons'
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons'

import SEO from '../components/seo'
import Layout from '../components/layout'

export default () => (
  <>
    <SEO />
    <Layout>
      <h1>About</h1>
      
      <h2>Background</h2>

      <p>
        Born & raised in the French Alps ( <i><a href="https://www.qwant.com/maps/place/admin:osm:relation:80348@Grenoble_38000-38100" target="_blank" rel="noopener noreferrer">Grenoble</a></i> 🏔️),
        I obtained a Master's degree in Telecom & CS at <i>INSA de Lyon</i>.
      </p>

      <p>
        After working 2 years as a Product Engineer (full-stack web development & data science)
        at <i><a href="https://www.ekimetrics.com/" target="_blank" rel="noopener noreferrer">Ekimetrics</a></i> in Paris,
        I relocated in 2017 to South-East Asia (Singapore 🇸🇬) to explore new opportunities and challenges.
      </p>

      <p>
        2 and a half years later it was time to move back to France, and to Grenoble.
        Since January 2020, I've been working as a freelance full-stack developer for <i><a href="https://beta.gouv.fr/" target="_blank" rel="noopener noreferrer">beta.gouv.fr</a></i>.
      </p>

      <br />

      <h2>Work Experiences & Skills</h2>

      <p>
        I've been working as a full-stack developer since 2015, on a dozen+ different projects,
        in teams of various sizes and nationalities.
      </p>

      <p>
        I've developed and maintained applications using all kinds of languages, frameworks, databases and cloud providers.
        I'm most comfortable with Python (Django) & JavaScript (Vue).
      </p>

      <p>
        I enjoy writing clean code and building solid APIs. Open-source by default :)
      </p>

      <p>
        See <Link to='/work'>Work experiences</Link> for more details, and <Link to='/uses'>Uses</Link> for the tools I work with.
      </p>

      <br />

      <h2>Open Source</h2>

      <p>
        Outside of work, I also build and contribute to open-source projects:
        {' '}<Link to='/projects/openfoodfacts-prices'>Open Prices</Link> (which I started and maintain),
        {' '}<Link to='/projects/cinepleinair'>CinéPleinAir</Link>,
        {' '}<Link to='/projects/epicerie-elefan'>l'Éléfàn</Link>
        {' '}and the <Link to='/projects/quiz-anthropocene'>Quiz de l'Anthropocène</Link>.
      </p>

      <p>
        See <Link to='/projects'>Projects</Link> for the full list.
      </p>

      <br />

      <h2>Passions</h2>

      <p>
        <FontAwesomeIcon icon={faBookReader} />&nbsp;
        <b>Fields I care about</b>
        <br />
        Data journalism & visualization, Cartography, Digital commons, Privacy, Knowledge Management, Social entrepreneurship,
        Education & Civic tech, Decentralization, Zero waste, Sustainability & Resilience,
        Future of food, Maker culture & Low tech, Urbanism & Urbex, Creative code, Contemporary art with a touch of data
      </p>

      <p>
        <FontAwesomeIcon icon={faHiking} />&nbsp;
        <b>A subset of activities I enjoy doing</b>
        <br />
        Reading & Learning, Football, Hiking & trail running, Cycling, Piano, Snowboard, Sailing, Backpacking, Tinkering, Stargazing
      </p>

      <p>
        I also keep <Link to='/lists'>Lists</Link> of things I like, and write on the <Link to='/blog'>Blog</Link> from time to time.
      </p>

      <br />

      <h2>Elsewhere Online</h2>

      <p>
        <FontAwesomeIcon icon={faLinkedin} />&nbsp;
        <a href="https://www.linkedin.com/in/raphaelodini/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <br />
        <FontAwesomeIcon icon={faGithub} />&nbsp;
        <a href="https://github.com/raphodn" target="_blank" rel="noopener noreferrer">GitHub</a> (@raphodn)
      </p>

      <br />

      <h2>Contact</h2>

      <p>
        You can reach out to me via email (firstname <i className="smaller">dot</i> lastname <i className="smaller">at</i> protonmail <i className="smaller">dot</i> com).
      </p>
    </Layout>
  </>
)
