// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Done {
    event Done(
        address indexed from,
        address indexed to,
        uint amount,
        string note
    );

    function pay(string calldata note) external payable {
        require(msg.value > 0, "No ETH sent");

        emit Done(msg.sender, address(this), msg.value, note);
    }
}
