    import "./input.css";

    function CardDetails({ name, position, company, setName, setPosition, setCompany }) {
    const inputClassName = "input-box";

    return (
        <>
        <input
            className={inputClassName}
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
        />
        <input
            className={inputClassName}
            type="text"
            placeholder="Enter your position"
            value={position}
            onChange={(e) => setPosition(e.target.value)}
        />
        <input
            className={inputClassName}
            type="text"
            placeholder="Enter your company name"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
        />
        <button
            type="button"
            onClick={() => window.print()}
            className={inputClassName}
        >
            Print Id
        </button>
        </>
    );
    }

    export default CardDetails;
