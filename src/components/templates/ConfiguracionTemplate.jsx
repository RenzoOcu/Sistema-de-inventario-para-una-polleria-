import styled from "styled-components";
import { Link } from "react-router-dom";
import { DataModulosConfiguracion } from "../../utils/dataEstatica";

export function ConfiguracionTemplate() {
  return (
    <Container>
      <div id="cards">
        {DataModulosConfiguracion.map((item, index) => (
          <Link
            to={item.link}
            className="card"
            key={index}
          >
            <div className="card-content">
              <div className="card-image">
                <img src={item.icono} alt={item.title} />
              </div>
              <div className="card-info-wrapper">
                <div className="card-info-title">
                  <h3>{item.title}</h3>
                  <h4>{item.subtitle}</h4>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </Container>
  );
}

const Container = styled.div`
  background: #141414;
  padding: 20px;
  min-height: 100vh;
  box-sizing: border-box;

  #cards {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    justify-content: center;
    max-width: 916px;
    margin: 0 auto;
  }

  .card {
    width: 300px;
    height: 260px;
    background: #171717;
    border-radius: 12px;
    display: flex;
    flex-direction: column;
    color: white;
    text-align: center;
    padding: 16px;
    box-sizing: border-box;
    border: 1px solid transparent;
    transition: 0.3s;

    &:hover {
      border: 1px solid #e91515ff;
      background: #1e1e1e;
    }
  }

  .card-content {
    display: flex;
    flex-direction: column;
    flex-grow: 1;
    justify-content: center;
    align-items: center;
  }

  .card-image {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100px;
    margin-bottom: 16px;

    img {
      width: 60px;
      height: 60px;
      object-fit: contain;
      filter: grayscale(100%);
      transition: 0.3s;

      &:hover {
        filter: grayscale(0);
      }
    }
  }

  .card-info-wrapper {
    display: flex;
    flex-grow: 1;
    justify-content: center;
    align-items: center;
    padding: 0 20px;
  }

  .card-info-title h3 {
    font-size: 1.2em;
    margin: 0 0 8px 0;
    font-weight: 600;
    color: white;
  }

  .card-info-title h4 {
    font-size: 0.9em;
    color: #aaa;
    margin: 0;
    font-weight: 500;
  }

  @media (max-width: 1000px) {
    .card {
      width: calc(50% - 8px);
    }
  }

  @media (max-width: 500px) {
    .card {
      width: 100%;
      height: 180px;
    }

    .card-image {
      height: 60px;
      margin-bottom: 8px;
    }

    .card-info-title h3 {
      font-size: 1em;
    }

    .card-info-title h4 {
      font-size: 0.8em;
    }
  }
`;