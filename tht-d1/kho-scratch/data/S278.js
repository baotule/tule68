makeLesson("S278", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "send",
        "Lượt"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "send",
        "Lượt"
      ]
    ],
    [
      2,
      [
        "receive",
        "Lượt"
      ],
      [
        "set",
        "Trái",
        0
      ],
      [
        "set",
        "Phải",
        0
      ],
      [
        "set",
        "Mở",
        0
      ],
      [
        "set",
        "Báo",
        "Chờ cả hai"
      ],
      [
        "wear",
        "Một"
      ],
      [
        "send",
        "Dấu"
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "set",
        "Trái",
        1
      ],
      [
        "send",
        "Kiểm"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "set",
        "Phải",
        1
      ],
      [
        "send",
        "Kiểm"
      ]
    ],
    [
      2,
      [
        "receive",
        "Kiểm"
      ],
      [
        "either",
        [
          "=",
          [
            "+",
            [
              "var",
              "Trái"
            ],
            [
              "var",
              "Phải"
            ]
          ],
          2
        ],
        [
          [
            "set",
            "Mở",
            1
          ],
          [
            "set",
            "Báo",
            "Đủ hai"
          ],
          [
            "wear",
            "Hai"
          ]
        ],
        [
          [
            "either",
            [
              "=",
              [
                "var",
                "Trái"
              ],
              1
            ],
            [
              [
                "set",
                "Báo",
                "Chờ phải"
              ]
            ],
            [
              [
                "set",
                "Báo",
                "Chờ trái"
              ]
            ]
          ]
        ]
      ],
      [
        "send",
        "Dấu"
      ]
    ],
    [
      0,
      [
        "receive",
        "Dấu"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Trái"
          ],
          1
        ],
        [
          [
            "wear",
            "Hai"
          ]
        ],
        [
          [
            "wear",
            "Một"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Dấu"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Phải"
          ],
          1
        ],
        [
          [
            "wear",
            "Hai"
          ]
        ],
        [
          [
            "wear",
            "Một"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Trái",
    "Phải",
    "Mở",
    "Báo"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        5,
        2,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "+",
          [
            "var",
            "Trái"
          ],
          [
            "var",
            "Phải"
          ]
        ],
        1
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Trái": 1,
    "Phải": 0,
    "Mở": 0,
    "Báo": "Chờ phải",
    "thirdWear": 1,
    "wear": 2,
    "otherWear": 1
  },
  "hint": "Ba người gác:Thêm một cờ và sửa tổng.",
  "positions": [
    [
      -130,
      20
    ],
    [
      130,
      20
    ],
    [
      0,
      -70
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    75
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Chọn bạn gác trái và phải bằng cách bấm từng bạn. Mỗi người chỉ xác nhận một lần trong lượt. Khi đủ hai người, cửa mới mở. Cửa báo đang chờ ai; bấm Cửa mặt trời để hủy lượt cũ hoặc bắt đầu lượt mới.",
    "call": "Đèn cửa chờ người còn thiếu",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Trái": 1,
          "Phải": 0,
          "Mở": 0,
          "Báo": "Chờ phải",
          "thirdWear": 1,
          "wear": 2,
          "otherWear": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Trái": 1,
          "Phải": 1,
          "Mở": 1,
          "Báo": "Đủ hai",
          "thirdWear": 2,
          "wear": 2,
          "otherWear": 2
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 2
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Trái": 0,
          "Phải": 1,
          "Mở": 0,
          "Báo": "Chờ trái",
          "thirdWear": 1,
          "wear": 1,
          "otherWear": 2
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 1
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Mở": 0,
          "Trái": 0,
          "Phải": 0,
          "Báo": "Chờ cả hai"
        }
      }
    ]
  },
  "printCompact": true
});
