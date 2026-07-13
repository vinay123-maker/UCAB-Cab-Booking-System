function CabCard({ cab, selectedCab, onSelect }) {
    return (
      <div
        className={`card mb-3 shadow ${
          selectedCab === cab.type ? "border-primary" : ""
        }`}
      >
        <div className="card-body d-flex justify-content-between align-items-center">
  
          <div>
            <h4>
              {cab.icon} {cab.type}
            </h4>
  
            <p className="text-muted">
              {cab.description}
            </p>
          </div>
  
          <div className="text-end">
  
            <h4>₹{cab.price}</h4>
  
            <button
              className="btn btn-primary"
              onClick={() => onSelect(cab)}
            >
              Select
            </button>
  
          </div>
  
        </div>
      </div>
    );
  }
  
  export default CabCard;