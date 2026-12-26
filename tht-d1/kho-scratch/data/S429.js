makeLesson("S429", {
  "scripts": [
    [
      1,
      [
        "flag"
      ],
      [
        "set",
        "A",
        1
      ],
      [
        "set",
        "B",
        2
      ],
      [
        "set",
        "Giờ A",
        22
      ],
      [
        "send",
        "Tính"
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "set",
        "A",
        [
          "+",
          1,
          [
            "mod",
            [
              "var",
              "A"
            ],
            3
          ]
        ]
      ],
      [
        "send",
        "Tính"
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "set",
        "B",
        [
          "+",
          1,
          [
            "mod",
            [
              "var",
              "B"
            ],
            3
          ]
        ]
      ],
      [
        "send",
        "Tính"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Giờ A",
        [
          "mod",
          [
            "+",
            [
              "var",
              "Giờ A"
            ],
            6
          ],
          24
        ]
      ],
      [
        "send",
        "Tính"
      ]
    ],
    [
      1,
      [
        "receive",
        "Tính"
      ],
      [
        "set",
        "Lệch",
        [
          "-",
          [
            "item",
            [
              "var",
              "B"
            ],
            "Múi"
          ],
          [
            "item",
            [
              "var",
              "A"
            ],
            "Múi"
          ]
        ]
      ],
      [
        "set",
        "Tổng",
        [
          "+",
          [
            "var",
            "Giờ A"
          ],
          [
            "var",
            "Lệch"
          ]
        ]
      ],
      [
        "set",
        "Ngày",
        [
          "math",
          "floor",
          [
            "/",
            [
              "var",
              "Tổng"
            ],
            24
          ]
        ]
      ],
      [
        "set",
        "Giờ B",
        [
          "mod",
          [
            "var",
            "Tổng"
          ],
          24
        ]
      ],
      [
        "send",
        "Hiện"
      ]
    ],
    [
      0,
      [
        "receive",
        "Hiện"
      ],
      [
        "say",
        [
          "join",
          [
            "item",
            [
              "var",
              "A"
            ],
            "Tên"
          ],
          [
            "join",
            " · ",
            [
              "var",
              "Giờ A"
            ]
          ]
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Hiện"
      ],
      [
        "say",
        [
          "join",
          [
            "item",
            [
              "var",
              "B"
            ],
            "Tên"
          ],
          [
            "join",
            " · ",
            [
              "var",
              "Giờ B"
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Giờ A",
    "Giờ B",
    "Lệch",
    "Ngày",
    "A",
    "B",
    "Tổng"
  ],
  "lists": {
    "Tên": [
      "Hà Nội",
      "Tokyo",
      "London"
    ],
    "Múi": [
      7,
      9,
      0
    ]
  },
  "hiddenVars": [
    "Tổng"
  ],
  "bugs": [
    {
      "path": [
        4,
        2
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Lệch",
        [
          "-",
          [
            "item",
            [
              "var",
              "A"
            ],
            "Múi"
          ],
          [
            "item",
            [
              "var",
              "B"
            ],
            "Múi"
          ]
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Giờ A": 22,
    "Giờ B": 0,
    "Lệch": 2,
    "Ngày": 1,
    "A": 1,
    "B": 2
  },
  "hint": "Múi mới:Thêm Sydney +10 giờ chuẩn và thử sang ngày.",
  "positions": [
    [
      -145,
      -40
    ],
    [
      170,
      -115
    ],
    [
      -5,
      -120
    ],
    [
      110,
      10
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    26,
    90,
    100
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Đồng hồ A chọn thành phố xuất phát, bấm Đồng hồ B chọn thành phố đích; Mốc tăng giờ A 6 giờ theo vòng 24. Bạn nhỏ tính giờ địa phương B bằng hiệu múi giờ: Hà Nội +7, Tokyo +9, London +0 (giả định giờ chuẩn). Ngày -1/0/1 là hôm trước/cùng ngày/hôm sau. Hai đồng hồ hiện tên và số giờ.",
    "call": "Hiện hai mặt đồng hồ cùng thời điểm",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Giờ A": 22,
          "Giờ B": 0,
          "Lệch": 2,
          "Ngày": 1,
          "A": 1,
          "B": 2
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 3
          }
        ],
        "expect": {
          "Giờ A": 4,
          "Giờ B": 21,
          "Lệch": -7,
          "Ngày": -1,
          "B": 3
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
          }
        ],
        "expect": {
          "Giờ A": 4,
          "Giờ B": 4,
          "Lệch": 0,
          "Ngày": 0,
          "A": 2,
          "B": 2
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          }
        ],
        "expect": {
          "Giờ A": 22,
          "Giờ B": 15,
          "Lệch": -7,
          "Ngày": 0
        }
      }
    ]
  },
  "varPositions": {
    "Giờ A": [
      6,
      6
    ],
    "Giờ B": [
      145,
      6
    ],
    "Lệch": [
      285,
      6
    ],
    "Ngày": [
      6,
      34
    ],
    "A": [
      145,
      34
    ],
    "B": [
      285,
      34
    ]
  },
  "printCompact": true
});
