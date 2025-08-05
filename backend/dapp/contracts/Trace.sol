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
     * @param location The geographical location or facility where the trace step occurred
     * @param status The current status or action performed at this step (e.g., "Harvested", "Processed", "Shipped")
     * @param time Unix timestamp when this trace step was recorded
     */
    struct TraceStep {
        string location;    // Location where the trace event occurred
        string status;      // Status or description of what happened at this step
        uint256 time;       // Timestamp of when this step was recorded
    }

    /**
     * @dev Mapping from product ID to an array of trace steps
     * @notice Each product can have multiple trace steps representing its journey through the supply chain
     * Key: Product ID (uint256) -> Value: Array of TraceStep structs
     */
    mapping(uint256 => TraceStep[]) public productTraceInfo;

    /**
     * @dev Emitted when new trace information is added for a product
     * @param productId The unique identifier of the product being traced
     * @param location The location where the trace step occurred
     * @param status The status or action performed at this step
     * @param time The timestamp when this step was recorded
     */
    event TraceInfoAdded(uint256 productId, string location, string status, uint256 time);

    /**
     * @notice Adds a new trace step to a product's supply chain journey
     * @dev Creates a new TraceStep and appends it to the product's trace history
     * @param productId The unique identifier of the product to add trace information for
     * @param location The geographical location or facility name where this step occurred
     * @param status The current status or description of the action (e.g., "Harvested", "Processed")
     * @param time Unix timestamp representing when this step occurred
     * 
     * Emits a {TraceInfoAdded} event for off-chain monitoring and indexing.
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
     * @dev Useful for determining how many steps exist before iterating through them
     * @param productId The unique identifier of the product to query
     * @return The number of trace steps recorded for this product
     * 
     * Requirements:
     * - Product must have at least one trace step recorded
     */
    function getTraceCount(uint256 productId) public view returns (uint256) {
        // Ensure the product has trace information before returning count
        require(productTraceInfo[productId].length > 0, "This product currently has no traceability information on the system.");

        // Return the total number of trace steps for this product
        return productTraceInfo[productId].length;
    }

    /**
     * @notice Retrieves a specific trace step for a product by its index
     * @dev Returns the details of a single trace step in the product's journey
     * @param productId The unique identifier of the product
     * @param index The index of the trace step to retrieve (0-based indexing)
     * @return location The location where this trace step occurred
     * @return status The status or action performed at this step
     * @return time The timestamp when this step was recorded
     * 
     * Requirements:
     * - Product must have trace information recorded
     * - Index must be valid (less than the total number of steps)
     */
    function getTraceStep(uint256 productId, uint256 index) public view returns (string memory, string memory, uint256) {
        // Validate that the requested index exists within the trace array
        require(index < productTraceInfo[productId].length, "Invalid index");
        
        // Ensure the product has trace information available
        require(productTraceInfo[productId].length > 0, "This product currently has no traceability information on the system.");

        // Load the specific trace step from storage into memory for gas efficiency
        TraceStep memory step = productTraceInfo[productId][index];
        
        // Return the trace step details as a tuple
        return (step.location, step.status, step.time);
    }
}