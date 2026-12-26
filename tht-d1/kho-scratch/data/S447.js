makeLesson("S447", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Ô",
        1
      ],
      [
        "set",
        "Giờ",
        8
      ],
      [
        "set",
        "Bật",
        1
      ],
      [
        "set",
        "Pin",
        0
      ],
      [
        "set",
        "Trực tiếp",
        0
      ],
      [
        "set",
        "Dùng pin",
        0
      ],
      [
        "set",
        "Ngoài",
        0
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "wipe",
        "Mẫu"
      ],
      [
        "wipe",
        "Dùng"
      ],
      [
        "push",
        1,
        "Dùng"
      ],
      [
        "push",
        0,
        "Dùng"
      ],
      [
        "push",
        1,
        "Dùng"
      ],
      [
        "push",
        0,
        "Dùng"
      ],
      [
        "push",
        1,
        "Dùng"
      ],
      [
        "push",
        0,
        "Dùng"
      ],
      [
        "send",
        "Chọn"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Bận"
          ],
          0
        ],
        [
          [
            "set",
            "Ô",
            [
              "+",
              1,
              [
                "mod",
                [
                  "var",
                  "Ô"
                ],
                6
              ]
            ]
          ],
          [
            "set",
            "Giờ",
            [
              "item",
              [
                "var",
                "Ô"
              ],
              "GiờL"
            ]
          ],
          [
            "send",
            "Chọn"
          ]
        ]
      ]
    ],
    [
      4,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Bận"
          ],
          0
        ],
        [
          [
            "replace",
            [
              "var",
              "Ô"
            ],
            [
              "-",
              1,
              [
                "item",
                [
                  "var",
                  "Ô"
                ],
                "Dùng"
              ]
            ],
            "Dùng"
          ],
          [
            "send",
            "Chọn"
          ]
        ]
      ]
    ],
    [
      4,
      [
        "receive",
        "Chọn"
      ],
      [
        "set",
        "Bật",
        [
          "item",
          [
            "var",
            "Ô"
          ],
          "Dùng"
        ]
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Bật"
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
      0,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Bận"
          ],
          0
        ],
        [
          [
            "set",
            "Bận",
            1
          ],
          [
            "together",
            "Chạy"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Dư nắng"
      ],
      [
        "add",
        "Trực tiếp",
        [
          "var",
          "Cần"
        ]
      ],
      [
        "add",
        "Pin",
        [
          "-",
          [
            "var",
            "Nắng"
          ],
          [
            "var",
            "Cần"
          ]
        ]
      ],
      [
        "if",
        [
          ">",
          [
            "var",
            "Pin"
          ],
          4
        ],
        [
          [
            "set",
            "Pin",
            4
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Chạy"
      ],
      [
        "set",
        "Pin",
        0
      ],
      [
        "set",
        "Trực tiếp",
        0
      ],
      [
        "set",
        "Dùng pin",
        0
      ],
      [
        "set",
        "Ngoài",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "wipe",
        "Mẫu"
      ],
      [
        "set",
        "i",
        0
      ],
      [
        "repeat",
        6,
        [
          [
            "add",
            "i",
            1
          ],
          [
            "set",
            "Nắng",
            [
              "item",
              [
                "var",
                "i"
              ],
              "NắngL"
            ]
          ],
          [
            "set",
            "Cần",
            [
              "×",
              2,
              [
                "item",
                [
                  "var",
                  "i"
                ],
                "Dùng"
              ]
            ]
          ],
          [
            "either",
            [
              ">",
              [
                "var",
                "Nắng"
              ],
              [
                "var",
                "Cần"
              ]
            ],
            [
              [
                "send",
                "Dư nắng"
              ]
            ],
            [
              [
                "send",
                "Thiếu nắng"
              ]
            ]
          ],
          [
            "push",
            [
              "join",
              [
                "join",
                [
                  "item",
                  [
                    "var",
                    "i"
                  ],
                  "GiờL"
                ],
                ": "
              ],
              [
                "var",
                "Pin"
              ]
            ],
            "Mẫu"
          ],
          [
            "send",
            "Đèn"
          ],
          [
            "wait",
            0.2
          ]
        ]
      ],
      [
        "set",
        "Bận",
        0
      ]
    ],
    [
      0,
      [
        "receive",
        "Thiếu nắng"
      ],
      [
        "add",
        "Trực tiếp",
        [
          "var",
          "Nắng"
        ]
      ],
      [
        "set",
        "Thiếu",
        [
          "-",
          [
            "var",
            "Cần"
          ],
          [
            "var",
            "Nắng"
          ]
        ]
      ],
      [
        "either",
        [
          ">",
          [
            "var",
            "Thiếu"
          ],
          [
            "var",
            "Pin"
          ]
        ],
        [
          [
            "add",
            "Dùng pin",
            [
              "var",
              "Pin"
            ]
          ],
          [
            "set",
            "Thiếu",
            [
              "-",
              [
                "var",
                "Thiếu"
              ],
              [
                "var",
                "Pin"
              ]
            ]
          ],
          [
            "set",
            "Pin",
            0
          ],
          [
            "add",
            "Ngoài",
            [
              "var",
              "Thiếu"
            ]
          ],
          [
            "push",
            [
              "join",
              [
                "join",
                [
                  "item",
                  [
                    "var",
                    "i"
                  ],
                  "GiờL"
                ],
                ": "
              ],
              [
                "var",
                "Thiếu"
              ]
            ],
            "Dãy"
          ]
        ],
        [
          [
            "add",
            "Dùng pin",
            [
              "var",
              "Thiếu"
            ]
          ],
          [
            "add",
            "Pin",
            [
              "×",
              -1,
              [
                "var",
                "Thiếu"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Đèn"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Cần"
          ],
          2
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
    "Bật",
    "Ô",
    "Pin",
    "Trực tiếp",
    "Dùng pin",
    "Ngoài",
    "Giờ",
    "i",
    "Nắng",
    "Cần",
    "Thiếu",
    "Bận"
  ],
  "lists": {
    "GiờL": [
      8,
      10,
      12,
      14,
      16,
      18
    ],
    "NắngL": [
      0,
      3,
      5,
      1,
      0,
      0
    ],
    "Dùng": [
      1,
      0,
      1,
      0,
      1,
      0
    ],
    "Dãy": [],
    "Mẫu": []
  },
  "hiddenVars": [
    "i",
    "Nắng",
    "Cần",
    "Thiếu",
    "Bận",
    "Ô"
  ],
  "bugs": [
    {
      "path": [
        5,
        4,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Pin",
        2
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Pin": 2,
    "Trực tiếp": 2,
    "Dùng pin": 2,
    "Ngoài": 2,
    "Bật": 1,
    "list": "8: 2",
    "mauList": "8: 0,10: 3,12: 4,14: 4,16: 2,18: 2"
  },
  "hint": "Pin khác:Thử sức chứa 3 và đổi các ô bật.",
  "positions": [
    [
      -95,
      -35
    ],
    [
      10,
      -30
    ],
    [
      -100,
      -130
    ],
    [
      35,
      -130
    ],
    [
      0,
      80
    ]
  ],
  "upright": true,
  "sizes": [
    32,
    32,
    25,
    26,
    73
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Có 6 ô giờ 8,10,12,14,16,18; nắng lần lượt 0,3,5,1,0,0. Thẻ số chọn ô, Công tắc bật/tắt đèn ô đó (cần 2 đơn vị nếu bật). Mặt Trời chạy lại từ pin rỗng, dùng nắng trực tiếp trước, phần dư sạc pin tối đa 4; thiếu mới lấy pin rồi điện ngoài. Dãy ghi chỉ giờ cần điện ngoài; Mẫu ghi pin cuối từng giờ. Biến Bật và dáng Công tắc báo ô đang bật hay tắt.",
    "call": "Chỉ những giờ cần lấy điện ngoài",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 2.5
          }
        ],
        "expect": {
          "Pin": 2,
          "Trực tiếp": 2,
          "Dùng pin": 2,
          "Ngoài": 2,
          "Bật": 1,
          "list": "8: 2",
          "mauList": "8: 0,10: 3,12: 4,14: 4,16: 2,18: 2"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 4
          },
          {
            "actor": 0
          },
          {
            "delay": 2.5
          }
        ],
        "expect": {
          "Pin": 2,
          "Ngoài": 0,
          "Bật": 0,
          "list": "",
          "mauList": "8: 0,10: 3,12: 4,14: 4,16: 2,18: 2"
        }
      },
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
          },
          {
            "actor": 2
          },
          {
            "actor": 4
          },
          {
            "actor": 0
          },
          {
            "delay": 2.5
          }
        ],
        "expect": {
          "Pin": 0,
          "Dùng pin": 4,
          "Ngoài": 2,
          "list": "8: 2",
          "mauList": "8: 0,10: 3,12: 4,14: 4,16: 2,18: 0"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 4
          },
          {
            "actor": 0
          },
          {
            "delay": 2.5
          }
        ],
        "expect": {
          "Pin": 2,
          "Trực tiếp": 4,
          "Dùng pin": 2,
          "Ngoài": 2,
          "list": "8: 2",
          "mauList": "8: 0,10: 1,12: 4,14: 4,16: 2,18: 2"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 4
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 4
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 4
          },
          {
            "actor": 0
          },
          {
            "delay": 2.5
          }
        ],
        "expect": {
          "Pin": 0,
          "Trực tiếp": 5,
          "Dùng pin": 4,
          "Ngoài": 3,
          "list": "8: 2,18: 1",
          "mauList": "8: 0,10: 1,12: 4,14: 3,16: 1,18: 0"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 4
          }
        ],
        "expect": {
          "Giờ": 10,
          "Bật": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 4
          }
        ],
        "expect": {
          "Giờ": 8,
          "Bật": 0
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      305,
      217,
      160,
      112
    ],
    "Mẫu": [
      305,
      5,
      160,
      204
    ]
  },
  "printCompact": true,
  "printSplit": 6
});
