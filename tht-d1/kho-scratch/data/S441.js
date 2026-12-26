makeLesson("S441", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Loại",
        "Giấy"
      ],
      [
        "set",
        "Cân cả",
        5
      ],
      [
        "set",
        "Bì",
        1
      ],
      [
        "send",
        "Xóa"
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "send",
        "Xóa"
      ]
    ],
    [
      1,
      [
        "receive",
        "Xóa"
      ],
      [
        "set",
        "Sạch",
        0
      ],
      [
        "set",
        "Giấy sạch",
        0
      ],
      [
        "set",
        "Nhựa sạch",
        0
      ],
      [
        "set",
        "Chuyến",
        0
      ],
      [
        "set",
        "Sai",
        0
      ],
      [
        "wipe",
        "Dãy"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Loại",
        "Giấy"
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "set",
        "Loại",
        "Nhựa"
      ]
    ],
    [
      4,
      [
        "flag"
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      5,
      [
        "flag"
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      4,
      [
        "click"
      ],
      [
        "set",
        "Cân cả",
        [
          "+",
          2,
          [
            "mod",
            [
              "+",
              [
                "var",
                "Cân cả"
              ],
              1
            ],
            9
          ]
        ]
      ],
      [
        "nextCostume"
      ]
    ],
    [
      5,
      [
        "click"
      ],
      [
        "set",
        "Bì",
        [
          "-",
          4,
          [
            "var",
            "Bì"
          ]
        ]
      ],
      [
        "nextCostume"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "either",
        [
          "<",
          [
            "var",
            "Cân cả"
          ],
          [
            "var",
            "Bì"
          ]
        ],
        [
          [
            "add",
            "Sai",
            1
          ],
          [
            "say",
            "Cân lại"
          ]
        ],
        [
          [
            "set",
            "Sạch",
            [
              "-",
              [
                "var",
                "Cân cả"
              ],
              [
                "var",
                "Bì"
              ]
            ]
          ],
          [
            "either",
            [
              "=",
              [
                "var",
                "Loại"
              ],
              "Giấy"
            ],
            [
              [
                "add",
                "Giấy sạch",
                [
                  "var",
                  "Sạch"
                ]
              ]
            ],
            [
              [
                "add",
                "Nhựa sạch",
                [
                  "var",
                  "Sạch"
                ]
              ]
            ]
          ],
          [
            "add",
            "Chuyến",
            1
          ],
          [
            "push",
            [
              "join",
              [
                "var",
                "Loại"
              ],
              [
                "join",
                ": ",
                [
                  "var",
                  "Sạch"
                ]
              ]
            ],
            "Dãy"
          ],
          [
            "say",
            [
              "join",
              "Sạch ",
              [
                "var",
                "Sạch"
              ]
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Loại",
    "Cân cả",
    "Bì",
    "Sạch",
    "Giấy sạch",
    "Nhựa sạch",
    "Chuyến",
    "Sai"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        9,
        2,
        3,
        0
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Sạch",
        [
          "var",
          "Cân cả"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Loại": "Nhựa",
    "Cân cả": 8,
    "Bì": 3,
    "Sạch": 5,
    "Giấy sạch": 4,
    "Nhựa sạch": 5,
    "Chuyến": 2,
    "Sai": 0,
    "list": "Giấy: 4,Nhựa: 5"
  },
  "hint": "Thêm vật liệu:Thêm kim loại, dùng cân riêng.",
  "positions": [
    [
      -175,
      -115
    ],
    [
      175,
      -115
    ],
    [
      -140,
      15
    ],
    [
      -20,
      15
    ],
    [
      -50,
      -105
    ],
    [
      65,
      -105
    ]
  ],
  "upright": true,
  "sizes": [
    27,
    28,
    100,
    100,
    95,
    100
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Giấy hoặc Bình chọn vật liệu. Bấm thẻ Cân cả đổi 2/5/8 kg; bấm thẻ Bì chọn 1/3 kg. Rô-bốt cân chuyến: nếu cả < bì thì ghi lỗi, không gom; nếu hợp lệ thì lấy cả trừ bì, cộng đúng loại, ghi biên bản. Bạn nhỏ xóa ngày. Mỗi lần bấm là một chuyến mới.",
    "call": "Bảng ngày thu ghi khối lượng sạch mỗi loại",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 1
          },
          {
            "actor": 3
          },
          {
            "actor": 4
          },
          {
            "actor": 5
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Loại": "Nhựa",
          "Cân cả": 8,
          "Bì": 3,
          "Sạch": 5,
          "Giấy sạch": 4,
          "Nhựa sạch": 5,
          "Chuyến": 2,
          "Sai": 0,
          "list": "Giấy: 4,Nhựa: 5"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 4
          },
          {
            "actor": 4
          },
          {
            "actor": 5
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Cân cả": 2,
          "Bì": 3,
          "Chuyến": 0,
          "Sai": 1,
          "list": ""
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Giấy sạch": 8,
          "Chuyến": 2,
          "list": "Giấy: 4,Giấy: 4"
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
          "Chuyến": 0,
          "Giấy sạch": 0,
          "Nhựa sạch": 0,
          "list": ""
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      310,
      81,
      160,
      136
    ]
  },
  "varPositions": {
    "Loại": [
      6,
      6
    ],
    "Cân cả": [
      145,
      6
    ],
    "Bì": [
      285,
      6
    ],
    "Sạch": [
      6,
      34
    ],
    "Giấy sạch": [
      145,
      34
    ],
    "Nhựa sạch": [
      285,
      34
    ],
    "Chuyến": [
      6,
      62
    ],
    "Sai": [
      145,
      62
    ]
  },
  "printCompact": true
});
