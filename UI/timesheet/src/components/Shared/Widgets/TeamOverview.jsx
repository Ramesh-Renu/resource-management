const TeamOverview = () => {
    return (
        <>
        <div className="team_overview">
            <div className="team_overview_header">
                <p>Team Overview</p>
            </div>
            <div className="team_overview_container">
                <div className="team_overview_container_col1">
                    <div className="">
                        <p>Total Employees</p>
                        <h2>38</h2>
                        <label>Employees</label>
                    </div>
                    <div className="">
                        <p>Resigned Employees</p>
                        <h2>05</h2>
                        <label>Employees</label>
                    </div>
                </div>
                <div className="team_overview_container_col2">
                    <div className="">
                        <p>Total Projects</p>
                        <h2>20+</h2>
                        <label>Projects</label>
                    </div>
                    <div className="">
                        <p>Jobs Applied</p>
                        <h2>100+</h2>
                        <label>Applicants</label>
                    </div>
                </div>
            </div>
        </div>
        </>
    )
}

export default TeamOverview;