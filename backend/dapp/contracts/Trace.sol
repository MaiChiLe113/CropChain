// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Trace {

    struct TraceStep {
        string location;
        string status;
        uint256 time;
    }

    mapping(uint256 => TraceStep[]) public productTraceInfo;

    event TraceInfoAdded(uint256 productId, string location, string status, uint256 time);

    function addTraceInfo(uint256 productId, string memory location, string memory status, uint256 time) public {
        TraceStep memory step = TraceStep({
            location: location,
            status: status,
            time: time
        });

        productTraceInfo[productId].push(step);
        emit TraceInfoAdded(productId, location, status, time);
    }

    function getTraceCount(uint256 productId) public view returns (uint256) {
        require(productTraceInfo[productId].length > 0, "This product currently has no traceability information on the system.");

        return productTraceInfo[productId].length;
    }

    function getTraceStep(uint256 productId, uint256 index) public view returns (string memory, string memory, uint256) {
        require(index < productTraceInfo[productId].length, "Invalid index");
        require(productTraceInfo[productId].length > 0, "This product currently has no traceability information on the system.");

        TraceStep memory step = productTraceInfo[productId][index];
        return (step.location, step.status, step.time);
    }
}