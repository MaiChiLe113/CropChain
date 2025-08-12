// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

/**
 * @title Trace
 * @notice A contract for tracking the supply chain journey of products
 * @dev Provides functionality to add and retrieve traceability information for products
 */
contract Trace {

    /**
     * @dev Structure representing a single step in a product's trace journey
     */
    struct TraceStep {
        string location;    // Location where the trace event occurred
        string status;      // Status or description of what happened at this step
        uint256 time;       // Timestamp of when this step was recorded
    }

    /**
     * @dev Mapping from product ID to an array of trace steps
     */
    mapping(uint256 => TraceStep[]) public productTraceInfo;

    /**
     * @dev Emitted when new trace information is added for a product
     */
    event TraceInfoAdded(uint256 productId, string location, string status, uint256 time);

    /**
     * @notice Adds a new trace step to a product's supply chain journey
     * @param productId The unique identifier of the product to add trace information for
     * @param location The geographical location or facility name where this step occurred
     * @param status The current status or description of the action
     * @param time Unix timestamp representing when this step occurred
     */
    function addTraceInfo(uint256 productId, string memory location, string memory status, uint256 time) public {
        // Create a new TraceStep struct with the provided information
        TraceStep memory step = TraceStep({
            location: location,
            status: status,
            time: time
        });

        // Add the new step to the product's trace history array
        productTraceInfo[productId].push(step);
        
        // Emit event for off-chain monitoring and supply chain transparency
        emit TraceInfoAdded(productId, location, status, time);
    }

    /**
     * @notice Returns the total number of trace steps recorded for a specific product
     * @param productId The unique identifier of the product to query
     * @return The number of trace steps recorded for this product (0 if none exist)
     */
    function getTraceCount(uint256 productId) public view returns (uint256) {
        // Simply return the length - allows checking count for new products
        return productTraceInfo[productId].length;
    }

    /**
     * @notice Retrieves a specific trace step for a product by its index
     * @param productId The unique identifier of the product
     * @param index The index of the trace step to retrieve (0-based indexing)
     * @return location The location where this trace step occurred
     * @return status The status or action performed at this step
     * @return time The timestamp when this step was recorded
     */
    function getTraceStep(uint256 productId, uint256 index) public view returns (string memory, string memory, uint256) {
        // Ensure the product has trace information available
        require(productTraceInfo[productId].length > 0, "This product currently has no traceability information on the system.");
        
        // Validate that the requested index exists within the trace array
        require(index < productTraceInfo[productId].length, "Invalid index");

        // Load the specific trace step from storage into memory
        TraceStep memory step = productTraceInfo[productId][index];
        
        // Return the trace step details as a tuple
        return (step.location, step.status, step.time);
    }

    /**
     * @notice Check if a product has any trace information
     * @param productId The unique identifier of the product to check
     * @return true if the product has trace information, false otherwise
     */
    function hasTraceInfo(uint256 productId) public view returns (bool) {
        return productTraceInfo[productId].length > 0;
    }
}